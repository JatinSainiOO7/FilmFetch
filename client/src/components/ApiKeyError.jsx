function ApiKeyError() {
  return (
    <div className="api-key-error">
      <div className="error-icon">🔑</div>
      <h2>API Key Required</h2>
      <p>To use this app, you need a free OMDb API key.</p>
      
      <div className="steps">
        <h3>Quick Setup (2 minutes):</h3>
        <ol>
          <li>Visit: <a href="http://www.omdbapi.com/apikey.aspx" target="_blank" rel="noopener noreferrer">
            www.omdbapi.com/apikey.aspx
          </a></li>
          <li>Select the <strong>FREE</strong> tier (1,000 daily requests)</li>
          <li>Enter your email and submit</li>
          <li>Check your email and click the activation link</li>
          <li>Copy your API key</li>
          <li>Update <code>server/.env</code> with your key</li>
          <li>The server will auto-restart!</li>
        </ol>
      </div>

      <div className="note">
        <p>💡 The free tier is perfect for personal use and development!</p>
        <p>📄 See <code>GET_API_KEY.md</code> for detailed instructions</p>
      </div>
    </div>
  );
}

export default ApiKeyError;
