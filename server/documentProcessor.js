const { S3Client, GetObjectCommand } = require('@aws-sdk/client-s3');
const { BedrockRuntimeClient, InvokeModelCommand } = require('@aws-sdk/client-bedrock-runtime');

const s3Client = new S3Client({
  region: process.env.AWS_REGION || process.env.AWS_DEFAULT_REGION || 'us-west-2',
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
    sessionToken: process.env.AWS_SESSION_TOKEN
  }
});

const bedrockClient = new BedrockRuntimeClient({
  region: process.env.AWS_REGION || process.env.AWS_DEFAULT_REGION || 'us-west-2',
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
    sessionToken: process.env.AWS_SESSION_TOKEN
  }
});

// Extract text from document in S3
async function getDocumentFromS3(bucket, key) {
  try {
    const command = new GetObjectCommand({
      Bucket: bucket,
      Key: key
    });
    
    const response = await s3Client.send(command);
    const stream = response.Body;
    
    // Convert stream to string
    const chunks = [];
    for await (const chunk of stream) {
      chunks.push(chunk);
    }
    const buffer = Buffer.concat(chunks);
    return buffer.toString('utf-8');
  } catch (error) {
    console.error('Error fetching document from S3:', error);
    throw error;
  }
}

// Process document with Claude via Bedrock
async function processDocumentWithClaude(documentText) {
  const prompt = `You are analyzing a tender/RFQ document. Extract the following information if available in the document. Return ONLY a valid JSON object with these exact fields. If a field is not found, use null or empty string.

Sales Form Fields:
- opportunityTitle: The name/title of the opportunity or project
- customerName: The customer or client organization name
- marketSectorIndustry: The industry or market sector
- commercialMarketRegion: The geographic region or market
- pwinPercentage: Probability of winning (if mentioned)
- rfqTenderRelease: Date when RFQ/tender was released (format: YYYY-MM-DD)
- proposalDueRo: Proposal due date (format: YYYY-MM-DD)
- tenderSubmission: Tender submission date (format: YYYY-MM-DD)
- expectedAward: Expected award date (format: YYYY-MM-DD)
- deliveryStart: Delivery start date (format: YYYY-MM-DD)
- opportunityBackground: Brief background about the opportunity
- pricingApproach: Any pricing information or approach mentioned

Programmes Form Fields:
- spoeRequired: SPOE (Single Point of Entry) requirements mentioned
- solutionRequirements: Overall solution requirements described
- productDevelopmentRequirements: R&D, technology, or product development objectives for the equipment/solution
- itVmServerRequirements: IT infrastructure requirements including VM servers, iCMORE, NIBRAS, cyber security, open architecture, integration, or software requirements
- partnerScope: Scope of work involving partners or third parties
- exclusionsFromScope: Items explicitly excluded from scope or costing
- pmo: Programme Management Office requirements or involvement
- installationTestingCommissioning: Installation, testing, and commissioning requirements from programme management
- fatSatSupport: Factory Acceptance Test (FAT) and Site Acceptance Test (SAT) support requirements

Document text:
${documentText.substring(0, 50000)}

Return ONLY valid JSON, no other text.`;

  try {
    const command = new InvokeModelCommand({
      modelId: 'anthropic.claude-3-sonnet-20240229-v1:0',
      contentType: 'application/json',
      accept: 'application/json',
      body: JSON.stringify({
        anthropic_version: 'bedrock-2023-05-31',
        max_tokens: 4096,
        messages: [
          {
            role: 'user',
            content: prompt
          }
        ]
      })
    });

    const response = await bedrockClient.send(command);
    const responseBody = JSON.parse(new TextDecoder().decode(response.body));
    const extractedText = responseBody.content[0].text;
    
    // Parse the JSON response
    const jsonMatch = extractedText.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    
    return {};
  } catch (error) {
    console.error('Error processing with Claude:', error);
    return {};
  }
}

// Main function to process uploaded document
async function analyzeDocument(bucket, key) {
  try {
    console.log(`Processing document: ${key} from bucket: ${bucket}`);
    
    // Get document from S3
    const documentText = await getDocumentFromS3(bucket, key);
    
    // Process with Claude
    const extractedData = await processDocumentWithClaude(documentText);
    
    console.log('Extracted data:', extractedData);
    return extractedData;
  } catch (error) {
    console.error('Error in document analysis:', error);
    return {};
  }
}

module.exports = { analyzeDocument };
