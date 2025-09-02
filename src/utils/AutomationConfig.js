class AutomationConfig {
  constructor() {
    this.configs = new Map();
    this.defaultConfig = {
      fillForms: true,
      clickButtons: true,
      skipSubmit: true,
      maxClicks: 3,
      delayBetweenActions: 1000,
      formData: {
        email: 'test@example.com',
        password: 'password123',
        name: 'John Doe',
        phone: '123-456-7890',
        address: '123 Main St',
        defaultText: 'Sample text',
        number: '123'
      }
    };
  }

  createConfig(name, config = {}) {
    this.configs.set(name, {
      ...this.defaultConfig,
      ...config,
      formData: {
        ...this.defaultConfig.formData,
        ...config.formData
      }
    });
    return this.configs.get(name);
  }

  getConfig(name) {
    return this.configs.get(name) || this.defaultConfig;
  }

  updateConfig(name, updates) {
    const existing = this.getConfig(name);
    const updated = {
      ...existing,
      ...updates,
      formData: {
        ...existing.formData,
        ...updates.formData
      }
    };
    this.configs.set(name, updated);
    return updated;
  }

  deleteConfig(name) {
    return this.configs.delete(name);
  }

  listConfigs() {
    return Array.from(this.configs.keys());
  }

  exportConfigs() {
    const configs = {};
    this.configs.forEach((value, key) => {
      configs[key] = value;
    });
    return JSON.stringify(configs, null, 2);
  }

  importConfigs(jsonString) {
    try {
      const configs = JSON.parse(jsonString);
      Object.entries(configs).forEach(([name, config]) => {
        this.configs.set(name, config);
      });
      return true;
    } catch (error) {
      console.error('Failed to import configs:', error);
      return false;
    }
  }

  createRuleSet(name, rules = []) {
    const config = this.getConfig(name) || { ...this.defaultConfig };
    config.automationRules = rules;
    this.configs.set(name, config);
    return config;
  }

  addRuleToConfig(configName, rule) {
    const config = this.getConfig(configName);
    if (!config.automationRules) {
      config.automationRules = [];
    }
    config.automationRules.push({
      id: Date.now(),
      ...rule
    });
    this.configs.set(configName, config);
    return config;
  }

  removeRuleFromConfig(configName, ruleId) {
    const config = this.getConfig(configName);
    if (config.automationRules) {
      config.automationRules = config.automationRules.filter(rule => rule.id !== ruleId);
      this.configs.set(configName, config);
    }
    return config;
  }

  static createPresetConfigs() {
    const configManager = new AutomationConfig();

    configManager.createConfig('formFiller', {
      fillForms: true,
      clickButtons: false,
      formData: {
        email: 'user@test.com',
        password: 'securepass123',
        name: 'Test User',
        phone: '555-0123',
        address: '456 Test Ave'
      }
    });

    configManager.createConfig('buttonClicker', {
      fillForms: false,
      clickButtons: true,
      maxClicks: 5,
      delayBetweenActions: 500
    });

    configManager.createConfig('fullAuto', {
      fillForms: true,
      clickButtons: true,
      skipSubmit: false,
      maxClicks: 10,
      delayBetweenActions: 2000
    });

    configManager.createConfig('cautious', {
      fillForms: true,
      clickButtons: true,
      skipSubmit: true,
      maxClicks: 1,
      delayBetweenActions: 3000
    });

    return configManager;
  }
}

export default AutomationConfig;