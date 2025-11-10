# How to Get Your Free OMDb API Key

The OMDb API requires a free API key to work. Here's how to get one:

## Steps:

1. **Visit**: http://www.omdbapi.com/apikey.aspx

2. **Select FREE tier** (1,000 daily requests)

3. **Enter your email address**

4. **Check your email** for the activation link

5. **Click the activation link** in the email

6. **Copy your API key** from the confirmation page

7. **Update the `.env` file**:
   - Open `server/.env`
   - Replace the API key:
   ```
   OMDB_API_KEY=your_new_api_key_here
   PORT=5000
   ```

8. **The server will automatically restart** and start working!

## Note:
The free tier gives you 1,000 requests per day, which is more than enough for development and personal use.

## Current Status:
The app is configured but needs a valid API key to fetch movie data.
