const API_URL = "http://127.0.0.1:8000";

// ----------------------------------------------------
// Get All Grants
// ----------------------------------------------------
export async function getGrants() {
  const response = await fetch(`${API_URL}/api/grants`);
  if (!response.ok) {
    throw new Error("Failed to fetch grants");
  }
  return response.json();
}

// ----------------------------------------------------
// Search Grants
// ----------------------------------------------------
export async function searchGrants(searchData) {
  const response = await fetch(`${API_URL}/api/search`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(searchData),
  });
  if (!response.ok) {
    throw new Error("Failed to search grants");
  }
  return response.json();
}

// ----------------------------------------------------
// Generate Proposal
// ----------------------------------------------------
export async function generateProposal(data) {
  const response = await fetch(`${API_URL}/api/proposal`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    throw new Error("Failed to generate proposal");
  }
  return response.json();
}

// ----------------------------------------------------
// AI Eligibility Score
// ----------------------------------------------------
export async function checkEligibility(data) {
  const response = await fetch(`${API_URL}/api/eligibility`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    throw new Error("Failed to calculate eligibility");
  }
  return response.json();
}

// ----------------------------------------------------
// Register User
// ----------------------------------------------------
export async function registerUser(data) {
  const response = await fetch(`${API_URL}/api/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  const result = await response.json();
  if (!response.ok) {
    throw new Error(result.detail || "Registration failed");
  }
  return result;
}

// ----------------------------------------------------
// Login User
// ----------------------------------------------------
export async function loginUser(userData) {
  const response = await fetch(`${API_URL}/api/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(userData),
  });
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.detail || "Login failed");
  }
  return data;
}

// ----------------------------------------------------
// AI Copilot
// ----------------------------------------------------
export async function sendCopilotMessage(message, startupProfile) {
  const response = await fetch(`${API_URL}/api/copilot`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      message,
      startup_profile: {
        startup_name: startupProfile.startupName,
        domain: startupProfile.domain,
        stage: startupProfile.stage,
        location: startupProfile.location,
        funding: startupProfile.funding,
      },
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to get copilot response");
  }

  return response.json();
}

// ----------------------------------------------------
// Analyze Startup (watsonx.ai)
// ----------------------------------------------------
export async function analyzeStartup(description) {
  const response = await fetch(`${API_URL}/api/analyze`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      description,
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to analyze startup");
  }

  return response.json();
}