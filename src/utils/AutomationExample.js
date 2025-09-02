import ScreenAutomation from './ScreenAutomation.js';
import AutomationConfig from './AutomationConfig.js';

export class AutomationExample {
  constructor() {
    this.automation = new ScreenAutomation();
    this.config = AutomationConfig.createPresetConfigs();
  }

  async exampleFormFilling() {
    console.log('🤖 Starting form filling example...');
    
    try {
      await this.automation.init();
      console.log('✅ Browser initialized');

      await this.automation.navigateTo('http://localhost:3000');
      console.log('✅ Navigated to localhost');

      const configData = this.config.getConfig('formFiller');
      const actions = await this.automation.autoInteract(configData);
      
      console.log('✅ Form filling completed:', actions);
      
    } catch (error) {
      console.error('❌ Error:', error);
    } finally {
      await this.automation.close();
    }
  }

  async exampleWithRules() {
    console.log('🤖 Starting rule-based automation example...');
    
    try {
      await this.automation.init();
      
      this.automation.addAutomationRule({
        type: 'navigate',
        url: 'http://localhost:3000'
      });
      
      this.automation.addAutomationRule({
        type: 'fill',
        data: {
          name: 'Automation Bot',
          email: 'bot@automation.com',
          phone: '555-AUTO-BOT'
        }
      });
      
      this.automation.addAutomationRule({
        type: 'wait',
        timeout: 2000
      });
      
      this.automation.addAutomationRule({
        type: 'click',
        selector: 'button',
        text: 'Save Draft'
      });

      const results = await this.automation.executeAutomationRules();
      console.log('✅ Rule execution completed:', results);
      
    } catch (error) {
      console.error('❌ Error:', error);
    } finally {
      await this.automation.close();
    }
  }

  async exampleElementDetection() {
    console.log('🤖 Starting element detection example...');
    
    try {
      await this.automation.init();
      await this.automation.navigateTo('http://localhost:3000');
      
      const elements = await this.automation.detectElements();
      console.log(`✅ Detected ${elements.length} interactive elements:`);
      
      elements.forEach((element, index) => {
        console.log(`${index + 1}. ${element.properties.tagName}${element.properties.type ? `[${element.properties.type}]` : ''} - "${element.properties.textContent || element.properties.placeholder}"`);
      });
      
    } catch (error) {
      console.error('❌ Error:', error);
    } finally {
      await this.automation.close();
    }
  }

  async runAllExamples() {
    console.log('🚀 Running all automation examples...\n');
    
    await this.exampleElementDetection();
    console.log('\n' + '='.repeat(50) + '\n');
    
    await this.exampleFormFilling();
    console.log('\n' + '='.repeat(50) + '\n');
    
    await this.exampleWithRules();
    console.log('\n✨ All examples completed!');
  }
}

export async function runDemo() {
  const example = new AutomationExample();
  await example.runAllExamples();
}

if (import.meta.url === `file://${process.argv[1]}`) {
  runDemo().catch(console.error);
}