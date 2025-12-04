# Quick Start Guide: n8n + Slack Notifications

## 🚀 Setup Steps

### Step 1: Install Dependencies (✓ Already Done)
```bash
npm install
```

### Step 2: Set Up Slack Webhook

1. Go to https://api.slack.com/apps
2. Click "Create New App" → "From scratch"
3. Name your app (e.g., "Playwright Test Bot")
4. Select your workspace
5. In the app settings, click "Incoming Webhooks"
6. Toggle "Activate Incoming Webhooks" to ON
7. Click "Add New Webhook to Workspace"
8. Select the channel (e.g., #test-notifications)
9. Copy the webhook URL

### Step 3: Configure Environment Variables

1. Copy the example file:
```bash
cp .env.example .env
```

2. Edit `.env` and add your Slack webhook URL:
```env
SLACK_WEBHOOK_URL=https://hooks.slack.com/services/YOUR/WEBHOOK/URL
N8N_WEBHOOK_URL=http://localhost:5678/webhook/test-results
ENABLE_SLACK_NOTIFICATIONS=true
PROJECT_NAME=AI API Testing Case Study
TEST_ENV=development
```

### Step 4: Start n8n

#### Option A: Using Docker (Recommended)
```bash
docker-compose up -d
```

#### Option B: Using NPM
```bash
npm install n8n -g
n8n start
```

### Step 5: Import n8n Workflow

1. Open n8n at http://localhost:5678
2. Create account (first time only)
3. Click "+" to create new workflow
4. Click the three dots (⋮) → "Import from File"
5. Select `n8n-workflows/slack-notification-workflow.json`
6. Configure Slack credentials:
   - Click on "Slack Success Message" node
   - Add credentials with your Slack webhook URL
7. Click "Save" and then "Activate" the workflow

### Step 6: Test the Setup

Run the test notification script:
```bash
node test-notification.js
```

You should see a notification in your Slack channel!

## 🧪 Running Tests with Notifications

### Run all tests with Slack notifications:
```bash
npm run test:with-notification
```

### Run tests with custom reporter:
```bash
npm run test:notify
```

### Regular test run (no notifications):
```bash
npm run test:chrome
```

## 📊 What Gets Sent to Slack?

✅ **Success Message** (when all tests pass):
- Project name
- Total tests count
- Pass/Fail counts
- Execution duration
- Environment
- Timestamp
- Link to HTML report

❌ **Failure Message** (when tests fail):
- All of the above PLUS:
- List of failed tests
- Error messages

## 🔧 Customization

### Change Slack Channel
Edit the workflow in n8n UI:
1. Click on Slack nodes
2. Change the channel selection

### Customize Message Format
Edit `utils/slackNotifier.js` and modify the `createSlackMessage()` method

### Add More Integrations
In n8n, you can add nodes for:
- Email notifications
- Microsoft Teams
- Discord
- Jira ticket creation
- And 300+ other services!

## 🐛 Troubleshooting

### Notifications not appearing in Slack?
- ✓ Check if n8n is running: http://localhost:5678
- ✓ Verify workflow is activated (toggle should be green)
- ✓ Check `.env` file has correct webhook URL
- ✓ Test webhook directly: `node test-notification.js`

### n8n webhook not responding?
- ✓ Ensure Docker container is running: `docker ps`
- ✓ Check workflow execution log in n8n UI
- ✓ Verify webhook URL matches in `.env`

### Tests run but no notification?
- ✓ Check `ENABLE_SLACK_NOTIFICATIONS=true` is set
- ✓ Run with: `npm run test:notify`
- ✓ Check console for error messages

## 📝 Notes

- The workflow processes test results and routes them based on pass/fail status
- Failed tests include detailed error information
- All notifications include a link to the HTML report
- The reporter is only active when `ENABLE_SLACK_NOTIFICATIONS=true`

## 🎯 Next Steps

1. Customize the Slack message format
2. Add more notification channels (email, Teams, etc.)
3. Set up CI/CD integration
4. Create dashboards in n8n for test metrics
5. Add automated retry logic for flaky tests

Happy Testing! 🚀
