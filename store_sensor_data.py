import boto3
import datetime
from decimal import Decimal

dynamodb = boto3.resource('dynamodb')
table = dynamodb.Table('sensor_data')

def lambda_handler(event, context):    
    try:
        item = {
            'data_type': event['data_type'],   
            'timestamp': datetime.datetime.utcnow().isoformat(),  
            'temperature': Decimal(str(event.get('temperature'))),
            'humidity': Decimal(str(event.get('humidity'))),
            'aqi': Decimal(str(event.get('aqi'))),
            'tvoc': Decimal(str(event.get('tvoc'))),
            'eco2': Decimal(str(event.get('eco2')))
        }

        table.put_item(Item=item)

        return {
            'statusCode': 200,
            'body': f"Stored {item['data_type']} reading at {item['timestamp']}"
        }

    except Exception as e:
        print("Error storing item:", e)
        return {
            'statusCode': 500,
            'body': 'Failed to store item'
        }
