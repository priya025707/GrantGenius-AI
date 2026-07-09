import os
from dotenv import load_dotenv

load_dotenv()

# Watsonx.ai
IBM_API_KEY = os.getenv("IBM_API_KEY")
IBM_PROJECT_ID = os.getenv("IBM_PROJECT_ID")
IBM_URL = os.getenv("IBM_URL")

# Watsonx Orchestrate
IBM_ORCHESTRATE_INSTANCE_URL = os.getenv("IBM_ORCHESTRATE_INSTANCE_URL")
IBM_AGENT_ID = os.getenv("IBM_AGENT_ID")