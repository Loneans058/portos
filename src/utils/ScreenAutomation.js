import puppeteer from 'puppeteer';

class ScreenAutomation {
  constructor(options = {}) {
    this.browser = null;
    this.page = null;
    this.options = {
      headless: options.headless ?? false,
      slowMo: options.slowMo ?? 100,
      defaultTimeout: options.defaultTimeout ?? 30000,
      ...options
    };
    this.automationRules = [];
  }

  async init() {
    try {
      this.browser = await puppeteer.launch({
        headless: this.options.headless,
        slowMo: this.options.slowMo,
        args: ['--no-sandbox', '--disable-setuid-sandbox']
      });
      this.page = await this.browser.newPage();
      await this.page.setDefaultTimeout(this.options.defaultTimeout);
      await this.page.setViewport({ width: 1920, height: 1080 });
      return true;
    } catch (error) {
      console.error('Failed to initialize browser:', error);
      return false;
    }
  }

  async navigateTo(url) {
    if (!this.page) {
      throw new Error('Browser not initialized. Call init() first.');
    }
    await this.page.goto(url, { waitUntil: 'networkidle2' });
  }

  async detectElements(selectors = []) {
    const defaultSelectors = [
      'button',
      'input[type="submit"]',
      'input[type="button"]',
      'a',
      'input[type="text"]',
      'input[type="email"]',
      'input[type="password"]',
      'textarea',
      'select',
      '[role="button"]',
      '.btn',
      '.button'
    ];

    const allSelectors = [...new Set([...defaultSelectors, ...selectors])];
    const elements = [];

    for (const selector of allSelectors) {
      try {
        const found = await this.page.$$(selector);
        for (let i = 0; i < found.length; i++) {
          const element = found[i];
          const boundingBox = await element.boundingBox();
          const isVisible = await element.isIntersectingViewport();
          
          if (boundingBox && isVisible) {
            const properties = await this.page.evaluate((el) => {
              return {
                tagName: el.tagName,
                type: el.type || '',
                id: el.id || '',
                className: el.className || '',
                textContent: el.textContent?.trim() || '',
                placeholder: el.placeholder || '',
                name: el.name || '',
                value: el.value || '',
                href: el.href || '',
                disabled: el.disabled || false
              };
            }, element);

            elements.push({
              selector,
              index: i,
              boundingBox,
              properties,
              element
            });
          }
        }
      } catch (error) {
        console.warn(`Failed to process selector ${selector}:`, error);
      }
    }

    return elements;
  }

  async clickElement(elementInfo) {
    try {
      if (elementInfo.properties.disabled) {
        console.log('Element is disabled, skipping click');
        return false;
      }

      await elementInfo.element.click();
      await this.page.waitForTimeout(500);
      return true;
    } catch (error) {
      console.error('Failed to click element:', error);
      return false;
    }
  }

  async fillForm(formData = {}) {
    const elements = await this.detectElements();
    const formElements = elements.filter(el => 
      ['INPUT', 'TEXTAREA', 'SELECT'].includes(el.properties.tagName)
    );

    const filled = [];

    for (const element of formElements) {
      const { properties } = element;
      let valueToFill = null;

      if (properties.name && formData[properties.name]) {
        valueToFill = formData[properties.name];
      } else if (properties.id && formData[properties.id]) {
        valueToFill = formData[properties.id];
      } else if (properties.type) {
        switch (properties.type.toLowerCase()) {
          case 'email':
            valueToFill = formData.email || 'test@example.com';
            break;
          case 'password':
            valueToFill = formData.password || 'password123';
            break;
          case 'text':
            if (properties.placeholder) {
              const placeholder = properties.placeholder.toLowerCase();
              if (placeholder.includes('name')) {
                valueToFill = formData.name || 'John Doe';
              } else if (placeholder.includes('phone')) {
                valueToFill = formData.phone || '123-456-7890';
              } else if (placeholder.includes('address')) {
                valueToFill = formData.address || '123 Main St';
              }
            }
            valueToFill = valueToFill || formData.defaultText || 'Sample text';
            break;
          case 'number':
            valueToFill = formData.number || '123';
            break;
        }
      }

      if (valueToFill && !properties.disabled) {
        try {
          await element.element.clear();
          await element.element.type(valueToFill);
          filled.push({
            element: properties,
            value: valueToFill
          });
          await this.page.waitForTimeout(200);
        } catch (error) {
          console.error('Failed to fill element:', error);
        }
      }
    }

    return filled;
  }

  addAutomationRule(rule) {
    this.automationRules.push({
      id: Date.now(),
      ...rule
    });
  }

  async executeAutomationRules() {
    const results = [];

    for (const rule of this.automationRules) {
      try {
        const result = await this.executeRule(rule);
        results.push({ rule, result, success: true });
      } catch (error) {
        results.push({ rule, error: error.message, success: false });
      }
    }

    return results;
  }

  async executeRule(rule) {
    switch (rule.type) {
      case 'click':
        return await this.executeClickRule(rule);
      case 'fill':
        return await this.executeFillRule(rule);
      case 'wait':
        return await this.executeWaitRule(rule);
      case 'navigate':
        return await this.executeNavigateRule(rule);
      default:
        throw new Error(`Unknown rule type: ${rule.type}`);
    }
  }

  async executeClickRule(rule) {
    const elements = await this.detectElements([rule.selector]);
    const matchingElements = elements.filter(el => {
      if (rule.text) {
        return el.properties.textContent.toLowerCase().includes(rule.text.toLowerCase());
      }
      return true;
    });

    if (matchingElements.length === 0) {
      throw new Error(`No elements found for selector: ${rule.selector}`);
    }

    const element = matchingElements[0];
    return await this.clickElement(element);
  }

  async executeFillRule(rule) {
    return await this.fillForm(rule.data);
  }

  async executeWaitRule(rule) {
    if (rule.selector) {
      await this.page.waitForSelector(rule.selector, { timeout: rule.timeout || 5000 });
    } else {
      await this.page.waitForTimeout(rule.timeout || 1000);
    }
    return true;
  }

  async executeNavigateRule(rule) {
    await this.navigateTo(rule.url);
    return true;
  }

  async autoInteract(options = {}) {
    const elements = await this.detectElements();
    const actions = [];

    const clickableElements = elements.filter(el => 
      ['BUTTON', 'A'].includes(el.properties.tagName) || 
      ['submit', 'button'].includes(el.properties.type)
    );

    const formElements = elements.filter(el => 
      ['INPUT', 'TEXTAREA', 'SELECT'].includes(el.properties.tagName) &&
      !['submit', 'button'].includes(el.properties.type)
    );

    if (options.fillForms !== false && formElements.length > 0) {
      const filled = await this.fillForm(options.formData || {});
      actions.push({ type: 'fill', result: filled });
    }

    if (options.clickButtons !== false && clickableElements.length > 0) {
      for (const element of clickableElements.slice(0, options.maxClicks || 3)) {
        if (options.skipSubmit && 
            (element.properties.type === 'submit' || 
             element.properties.textContent.toLowerCase().includes('submit'))) {
          continue;
        }

        const clicked = await this.clickElement(element);
        actions.push({ 
          type: 'click', 
          element: element.properties, 
          success: clicked 
        });

        if (options.delayBetweenActions) {
          await this.page.waitForTimeout(options.delayBetweenActions);
        }
      }
    }

    return actions;
  }

  async takeScreenshot(filename = `screenshot-${Date.now()}.png`) {
    if (!this.page) return null;
    await this.page.screenshot({ path: filename, fullPage: true });
    return filename;
  }

  async close() {
    if (this.browser) {
      await this.browser.close();
      this.browser = null;
      this.page = null;
    }
  }
}

export default ScreenAutomation;