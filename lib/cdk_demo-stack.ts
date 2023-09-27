import * as cdk from "aws-cdk-lib";
import { Construct } from "constructs";
import * as ec2 from "aws-cdk-lib/aws-ec2";

export class CdkDemoStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    const defaultVpc = ec2.Vpc.fromLookup(this, "VPC", { isDefault: true });
    
    
    const ec2Instance = new ec2.Instance(this, "ec2-instance", {
      vpc: defaultVpc,
      // securityGroup: serverSG,
      instanceType: ec2.InstanceType.of(
        ec2.InstanceClass.BURSTABLE2,
        ec2.InstanceSize.MICRO
        ),
        machineImage: new ec2.AmazonLinuxImage({
          generation: ec2.AmazonLinuxGeneration.AMAZON_LINUX_2,
        }),
      });
      
      // const serverSG = new ec2.SecurityGroup(this, "webserver-sg", {
      //   vpc: defaultVpc,
      //   allowAllOutbound: true,
      // });
      
      // serverSG.addIngressRule(
      //   ec2.Peer.anyIpv4(),
      //   ec2.Port.tcp(22),
      //   "allow SSH access from anywhere"
      //   );
      
  }
}
