const { DynamoDBClient } = require("@aws-sdk/client-dynamodb");
const { DynamoDBDocumentClient, QueryCommand } = require("@aws-sdk/lib-dynamodb");

const client = new DynamoDBClient({});
const ddb = DynamoDBDocumentClient.from(client);

exports.lambda_handler = async (event, context) => {

  console.log("event:", JSON.stringify(event, null, 2));
  const since = event?.since || new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();

  try {
    const params = {
      TableName: "sensor_data",
      KeyConditionExpression: "#dt = :val AND #ts >= :date",
      ExpressionAttributeNames: {
        "#dt": "data_type",
        "#ts": "timestamp"
      },
      ExpressionAttributeValues: {
        ":val": "readings",
        ":date": since
      },
      ScanIndexForward: false 
    };

    const response = await ddb.send(new QueryCommand(params));
    const items = response.Items || [];

    return {
      statusCode: 200,
      body: items
    };

  } catch (e) {
    console.error("Error getting data:", e);
    return {
      statusCode: 500,
      body: "Failed to get data"
    };
  }
};
