// Mock for expo-modules-core
class EventEmitter {
  listeners = [];
  
  addListener(listener) {
    this.listeners.push(listener);
    return { remove: () => this.removeListener(listener) };
  }
  
  removeListener(listener) {
    const index = this.listeners.indexOf(listener);
    if (index > -1) {
      this.listeners.splice(index, 1);
    }
  }
  
  emit() {
    this.listeners.forEach(listener => listener());
  }
  
  removeAllListeners() {
    this.listeners = [];
  }
}

// Mock the default export
module.exports = {
  EventEmitter,
  // Add other expo-modules-core exports as needed
};

// Also set the default export
module.exports.default = module.exports;
