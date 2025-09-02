import { runDemo } from './src/utils/AutomationExample.js';

console.log('🤖 Dynamic Screen Automation Tool Demo');
console.log('=====================================\n');

console.log('This demo will:');
console.log('1. Detect all interactive elements on the page');
console.log('2. Automatically fill forms with sample data');
console.log('3. Execute custom automation rules\n');

console.log('Make sure the Next.js app is running on http://localhost:3000');
console.log('Run: npm run dev\n');

console.log('Starting demo in 3 seconds...\n');

setTimeout(async () => {
  try {
    await runDemo();
  } catch (error) {
    console.error('Demo failed:', error);
    process.exit(1);
  }
}, 3000);