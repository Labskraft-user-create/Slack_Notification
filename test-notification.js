const { SlackNotifier } = require('./utils/slackNotifier');

/**
 * Test script to verify Slack/n8n notification setup
 * Run: node test-notification.js
 */

async function testNotification() {
    console.log('Testing Slack notification via n8n...\n');

    // Create notifier instance
    const notifier = new SlackNotifier();

    // Sample test results
    const mockTestResults = {
        total: 6,
        passed: 5,
        failed: 1,
        skipped: 0,
        duration: 2847,
        failedTestDetails: [
            {
                name: 'Scenario 5: DELETE - Delete an object and verify deletion',
                error: 'Expected substring not found in error message'
            }
        ],
        reportUrl: 'http://localhost:9323'
    };

    try {
        // Test successful notification
        console.log('Sending test notification with mock results...');
        await notifier.sendTestResults(mockTestResults);
        
        console.log('\n✓ Test notification sent successfully!');
        console.log('\nCheck your Slack channel for the notification.');
        console.log('If you don\'t see it, verify:');
        console.log('1. n8n is running at http://localhost:5678');
        console.log('2. The workflow is imported and activated');
        console.log('3. Environment variables are set correctly');
        console.log('4. Slack webhook URL is configured\n');

        // Test custom message
        console.log('Sending custom message...');
        await notifier.sendCustomMessage('n8n integration test successful!', 'success');
        
        console.log('✓ Custom message sent!\n');
    } catch (error) {
        console.error('\n✗ Failed to send notification:', error.message);
        console.error('\nTroubleshooting:');
        console.error('1. Check if N8N_WEBHOOK_URL is set in .env file');
        console.error('2. Verify n8n is running: http://localhost:5678');
        console.error('3. Check if the workflow is activated in n8n');
        console.error('4. Verify SLACK_WEBHOOK_URL is configured');
        process.exit(1);
    }
}

// Run the test
testNotification();
