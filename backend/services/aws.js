const { S3Client, CreateBucketCommand } = require('@aws-sdk/client-s3');
require('dotenv').config();

// Standard AWS v3 setup. Needs AWS_ACCESS_KEY_ID and AWS_SECRET_ACCESS_KEY.
const s3Client = new S3Client({ region: process.env.AWS_REGION || 'us-east-1' });

async function createS3Bucket(bucketName) {
  try {
    const command = new CreateBucketCommand({ Bucket: bucketName });
    const response = await s3Client.send(command);
    console.log("S3 Bucket created:", response);
    return response.Location || bucketName;
  } catch (err) {
    console.error("Error creating bucket:", err);
    throw err;
  }
}

// In a real application, you'd add EC2, RDS, and DynamoDB provisioning hooks here 
// using @aws-sdk/client-ec2 and @aws-sdk/client-rds.
// Example: launching an EC2 instance via AWS SDK RunInstancesCommand.

module.exports = {
  createS3Bucket
};
