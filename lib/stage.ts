import * as cdk from 'aws-cdk-lib';
import { Construct } from "constructs";
import { AWSCloudDevelopmentKitStack } from './aws_cloud_development_kit-stack';

export class AppStage extends cdk.Stage{
    constructor(scope: Construct, id: string, props?: cdk.StageProps){
        super(scope, id, props);
        new AWSCloudDevelopmentKitStack(this, 'AWSCloudDevelopmentKitStack');
    }
}
