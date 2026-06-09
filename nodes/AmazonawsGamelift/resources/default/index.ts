import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Accept Match",
					"value": "Accept Match",
					"action": "Accept Match",
					"description": "<p>Registers a player's acceptance or rejection of a proposed FlexMatch match. A matchmaking configuration may require player acceptance; if so, then matches built with that configuration cannot be completed unless all players accept the proposed match within a specified time limit. </p> <p>When FlexMatch builds a match, all the matchmaking tickets involved in the proposed match are placed into status <code>REQUIRES_ACCEPTANCE</code>. This is a trigger for your game to get acceptance from all players in the ticket. Acceptances are only valid for tickets when they are in this status; all other acceptances result in an error.</p> <p>To register acceptance, specify the ticket ID, a response, and one or more players. Once all players have registered acceptance, the matchmaking tickets advance to status <code>PLACING</code>, where a new game session is created for the match. </p> <p>If any player rejects the match, or if acceptances are not received before a specified timeout, the proposed match is dropped. The matchmaking tickets are then handled in one of two ways: For tickets where one or more players rejected the match or failed to respond, the ticket status is set to <code>CANCELLED</code>, and processing is terminated. For tickets where players have accepted or not yet responded, the ticket status is returned to <code>SEARCHING</code> to find a new match. A new matchmaking request for these players can be submitted as needed. </p> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-client.html\"> Add FlexMatch to a game client</a> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-events.html\"> FlexMatch events</a> (reference)</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.AcceptMatch"
						}
					}
				},
				{
					"name": "Claim Game Server",
					"value": "Claim Game Server",
					"action": "Claim Game Server",
					"description": "<p> <b>This operation is used with the Amazon GameLift FleetIQ solution and game server groups.</b> </p> <p>Locates an available game server and temporarily reserves it to host gameplay and players. This operation is called from a game client or client service (such as a matchmaker) to request hosting resources for a new game session. In response, Amazon GameLift FleetIQ locates an available game server, places it in <code>CLAIMED</code> status for 60 seconds, and returns connection information that players can use to connect to the game server. </p> <p>To claim a game server, identify a game server group. You can also specify a game server ID, although this approach bypasses Amazon GameLift FleetIQ placement optimization. Optionally, include game data to pass to the game server at the start of a game session, such as a game map or player information. </p> <p>When a game server is successfully claimed, connection information is returned. A claimed game server's utilization status remains <code>AVAILABLE</code> while the claim status is set to <code>CLAIMED</code> for up to 60 seconds. This time period gives the game server time to update its status to <code>UTILIZED</code> after players join. If the game server's status is not updated within 60 seconds, the game server reverts to unclaimed status and is available to be claimed by another request. The claim time period is a fixed value and is not configurable.</p> <p>If you try to claim a specific game server, this request will fail in the following cases:</p> <ul> <li> <p>If the game server utilization status is <code>UTILIZED</code>.</p> </li> <li> <p>If the game server claim status is <code>CLAIMED</code>.</p> </li> </ul> <note> <p>When claiming a specific game server, this request will succeed even if the game server is running on an instance in <code>DRAINING</code> status. To avoid this, first check the instance status by calling <a href=\"https://docs.aws.amazon.com/gamelift/latest/apireference/API_DescribeGameServerInstances.html\">DescribeGameServerInstances</a> .</p> </note> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/fleetiqguide/gsg-intro.html\">Amazon GameLift FleetIQ Guide</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.ClaimGameServer"
						}
					}
				},
				{
					"name": "Create Alias",
					"value": "Create Alias",
					"action": "Create Alias",
					"description": "<p>Creates an alias for a fleet. In most situations, you can use an alias ID in place of a fleet ID. An alias provides a level of abstraction for a fleet that is useful when redirecting player traffic from one fleet to another, such as when updating your game build. </p> <p>Amazon GameLift supports two types of routing strategies for aliases: simple and terminal. A simple alias points to an active fleet. A terminal alias is used to display messaging or link to a URL instead of routing players to an active fleet. For example, you might use a terminal alias when a game version is no longer supported and you want to direct players to an upgrade site. </p> <p>To create a fleet alias, specify an alias name, routing strategy, and optional description. Each simple alias can point to only one fleet, but a fleet can have multiple aliases. If successful, a new alias record is returned, including an alias ID and an ARN. You can reassign an alias to another fleet by calling <code>UpdateAlias</code>.</p> <p> <b>Related actions</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets\">All APIs by task</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.CreateAlias"
						}
					}
				},
				{
					"name": "Create Build",
					"value": "Create Build",
					"action": "Create Build",
					"description": "<p>Creates a new Amazon GameLift build resource for your game server binary files. Combine game server binaries into a zip file for use with Amazon GameLift. </p> <important> <p>When setting up a new game build for Amazon GameLift, we recommend using the CLI command <b> <a href=\"https://docs.aws.amazon.com/cli/latest/reference/gamelift/upload-build.html\">upload-build</a> </b>. This helper command combines two tasks: (1) it uploads your build files from a file directory to a Amazon GameLift Amazon S3 location, and (2) it creates a new build resource.</p> </important> <p>You can use the operation in the following scenarios:</p> <ul> <li> <p>To create a new game build with build files that are in an Amazon S3 location under an Amazon Web Services account that you control. To use this option, you give Amazon GameLift access to the Amazon S3 bucket. With permissions in place, specify a build name, operating system, and the Amazon S3 storage location of your game build.</p> </li> <li> <p>To directly upload your build files to a Amazon GameLift Amazon S3 location. To use this option, specify a build name and operating system. This operation creates a new build resource and also returns an Amazon S3 location with temporary access credentials. Use the credentials to manually upload your build files to the specified Amazon S3 location. For more information, see <a href=\"https://docs.aws.amazon.com/AmazonS3/latest/dev/UploadingObjects.html\">Uploading Objects</a> in the <i>Amazon S3 Developer Guide</i>. After you upload build files to the Amazon GameLift Amazon S3 location, you can't update them. </p> </li> </ul> <p>If successful, this operation creates a new build resource with a unique build ID and places it in <code>INITIALIZED</code> status. A build must be in <code>READY</code> status before you can create fleets with it.</p> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-build-intro.html\">Uploading Your Game</a> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-build-cli-uploading.html#gamelift-build-cli-uploading-create-build\"> Create a Build with Files in Amazon S3</a> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets\">All APIs by task</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.CreateBuild"
						}
					}
				},
				{
					"name": "Create Fleet",
					"value": "Create Fleet",
					"action": "Create Fleet",
					"description": "<p>Creates a fleet of Amazon Elastic Compute Cloud (Amazon EC2) instances to host your custom game server or Realtime Servers. Use this operation to configure the computing resources for your fleet and provide instructions for running game servers on each instance.</p> <p>Most Amazon GameLift fleets can deploy instances to multiple locations, including the home Region (where the fleet is created) and an optional set of remote locations. Fleets that are created in the following Amazon Web Services Regions support multiple locations: us-east-1 (N. Virginia), us-west-2 (Oregon), eu-central-1 (Frankfurt), eu-west-1 (Ireland), ap-southeast-2 (Sydney), ap-northeast-1 (Tokyo), and ap-northeast-2 (Seoul). Fleets that are created in other Amazon GameLift Regions can deploy instances in the fleet's home Region only. All fleet instances use the same configuration regardless of location; however, you can adjust capacity settings and turn auto-scaling on/off for each location.</p> <p>To create a fleet, choose the hardware for your instances, specify a game server build or Realtime script to deploy, and provide a runtime configuration to direct Amazon GameLift how to start and run game servers on each instance in the fleet. Set permissions for inbound traffic to your game servers, and enable optional features as needed. When creating a multi-location fleet, provide a list of additional remote locations.</p> <p>If you need to debug your fleet, fetch logs, view performance metrics or other actions on the fleet, create the development fleet with port 22/3389 open. As a best practice, we recommend opening ports for remote access only when you need them and closing them when you're finished. </p> <p>If successful, this operation creates a new Fleet resource and places it in <code>NEW</code> status, which prompts Amazon GameLift to initiate the <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-creating-all.html#fleets-creation-workflow\">fleet creation workflow</a>.</p> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-intro.html\">Setting up fleets</a> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-creating-debug.html#fleets-creating-debug-creation\">Debug fleet creation issues</a> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-intro.html\">Multi-location fleets</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.CreateFleet"
						}
					}
				},
				{
					"name": "Create Fleet Locations",
					"value": "Create Fleet Locations",
					"action": "Create Fleet Locations",
					"description": "<p>Adds remote locations to a fleet and begins populating the new locations with EC2 instances. The new instances conform to the fleet's instance type, auto-scaling, and other configuration settings. </p> <note> <p>This operation cannot be used with fleets that don't support remote locations. Fleets can have multiple locations only if they reside in Amazon Web Services Regions that support this feature and were created after the feature was released in March 2021.</p> </note> <p>To add fleet locations, specify the fleet to be updated and provide a list of one or more locations. </p> <p>If successful, this operation returns the list of added locations with their status set to <code>NEW</code>. Amazon GameLift initiates the process of starting an instance in each added location. You can track the status of each new location by monitoring location creation events using <a href=\"https://docs.aws.amazon.com/gamelift/latest/apireference/API_DescribeFleetEvents.html\">DescribeFleetEvents</a>.</p> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-intro.html\">Setting up fleets</a> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-intro.html\">Multi-location fleets</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.CreateFleetLocations"
						}
					}
				},
				{
					"name": "Create Game Server Group",
					"value": "Create Game Server Group",
					"action": "Create Game Server Group",
					"description": "<p> <b>This operation is used with the Amazon GameLift FleetIQ solution and game server groups.</b> </p> <p>Creates a Amazon GameLift FleetIQ game server group for managing game hosting on a collection of Amazon Elastic Compute Cloud instances for game hosting. This operation creates the game server group, creates an Auto Scaling group in your Amazon Web Services account, and establishes a link between the two groups. You can view the status of your game server groups in the Amazon GameLift console. Game server group metrics and events are emitted to Amazon CloudWatch.</p> <p>Before creating a new game server group, you must have the following: </p> <ul> <li> <p>An Amazon Elastic Compute Cloud launch template that specifies how to launch Amazon Elastic Compute Cloud instances with your game server build. For more information, see <a href=\"https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-launch-templates.html\"> Launching an Instance from a Launch Template</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>. </p> </li> <li> <p>An IAM role that extends limited access to your Amazon Web Services account to allow Amazon GameLift FleetIQ to create and interact with the Auto Scaling group. For more information, see <a href=\"https://docs.aws.amazon.com/gamelift/latest/fleetiqguide/gsg-iam-permissions-roles.html\">Create IAM roles for cross-service interaction</a> in the <i>Amazon GameLift FleetIQ Developer Guide</i>.</p> </li> </ul> <p>To create a new game server group, specify a unique group name, IAM role and Amazon Elastic Compute Cloud launch template, and provide a list of instance types that can be used in the group. You must also set initial maximum and minimum limits on the group's instance count. You can optionally set an Auto Scaling policy with target tracking based on a Amazon GameLift FleetIQ metric.</p> <p>Once the game server group and corresponding Auto Scaling group are created, you have full access to change the Auto Scaling group's configuration as needed. Several properties that are set when creating a game server group, including maximum/minimum size and auto-scaling policy settings, must be updated directly in the Auto Scaling group. Keep in mind that some Auto Scaling group properties are periodically updated by Amazon GameLift FleetIQ as part of its balancing activities to optimize for availability and cost.</p> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/fleetiqguide/gsg-intro.html\">Amazon GameLift FleetIQ Guide</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.CreateGameServerGroup"
						}
					}
				},
				{
					"name": "Create Game Session",
					"value": "Create Game Session",
					"action": "Create Game Session",
					"description": "<p>Creates a multiplayer game session for players in a specific fleet location. This operation prompts an available server process to start a game session and retrieves connection information for the new game session. As an alternative, consider using the Amazon GameLift game session placement feature with <a href=\"https://docs.aws.amazon.com/gamelift/latest/apireference/API_StartGameSessionPlacement.html\">StartGameSessionPlacement</a> , which uses FleetIQ algorithms and queues to optimize the placement process.</p> <p>When creating a game session, you specify exactly where you want to place it and provide a set of game session configuration settings. The fleet must be in <code>ACTIVE</code> status before a game session can be created in it. </p> <p>This operation can be used in the following ways: </p> <ul> <li> <p>To create a game session on an instance in a fleet's home Region, provide a fleet or alias ID along with your game session configuration. </p> </li> <li> <p>To create a game session on an instance in a fleet's remote location, provide a fleet or alias ID and a location name, along with your game session configuration. </p> </li> </ul> <p>If successful, a workflow is initiated to start a new game session. A <code>GameSession</code> object is returned containing the game session configuration and status. When the status is <code>ACTIVE</code>, game session connection information is provided and player sessions can be created for the game session. By default, newly created game sessions are open to new players. You can restrict new player access by using <a href=\"https://docs.aws.amazon.com/gamelift/latest/apireference/API_UpdateGameSession.html\">UpdateGameSession</a> to change the game session's player session creation policy.</p> <p>Game session logs are retained for all active game sessions for 14 days. To access the logs, call <a href=\"https://docs.aws.amazon.com/gamelift/latest/apireference/API_GetGameSessionLogUrl.html\">GetGameSessionLogUrl</a> to download the log files.</p> <p> <i>Available in Amazon GameLift Local.</i> </p> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-startsession\">Start a game session</a> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets\">All APIs by task</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.CreateGameSession"
						}
					}
				},
				{
					"name": "Create Game Session Queue",
					"value": "Create Game Session Queue",
					"action": "Create Game Session Queue",
					"description": "<p>Creates a placement queue that processes requests for new game sessions. A queue uses FleetIQ algorithms to determine the best placement locations and find an available game server there, then prompts the game server process to start a new game session. </p> <p>A game session queue is configured with a set of destinations (Amazon GameLift fleets or aliases), which determine the locations where the queue can place new game sessions. These destinations can span multiple fleet types (Spot and On-Demand), instance types, and Amazon Web Services Regions. If the queue includes multi-location fleets, the queue is able to place game sessions in all of a fleet's remote locations. You can opt to filter out individual locations if needed.</p> <p>The queue configuration also determines how FleetIQ selects the best available placement for a new game session. Before searching for an available game server, FleetIQ first prioritizes the queue's destinations and locations, with the best placement locations on top. You can set up the queue to use the FleetIQ default prioritization or provide an alternate set of priorities.</p> <p>To create a new queue, provide a name, timeout value, and a list of destinations. Optionally, specify a sort configuration and/or a filter, and define a set of latency cap policies. You can also include the ARN for an Amazon Simple Notification Service (SNS) topic to receive notifications of game session placement activity. Notifications using SNS or CloudWatch events is the preferred way to track placement activity.</p> <p>If successful, a new <code>GameSessionQueue</code> object is returned with an assigned queue ARN. New game session requests, which are submitted to queue with <a href=\"https://docs.aws.amazon.com/gamelift/latest/apireference/API_StartGameSessionPlacement.html\">StartGameSessionPlacement</a> or <a href=\"https://docs.aws.amazon.com/gamelift/latest/apireference/API_StartMatchmaking.html\">StartMatchmaking</a>, reference a queue's name or ARN. </p> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/queues-design.html\"> Design a game session queue</a> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/queues-creating.html\"> Create a game session queue</a> </p> <p> <b>Related actions</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/apireference/API_CreateGameSessionQueue.html\">CreateGameSessionQueue</a> | <a href=\"https://docs.aws.amazon.com/gamelift/latest/apireference/API_DescribeGameSessionQueues.html\">DescribeGameSessionQueues</a> | <a href=\"https://docs.aws.amazon.com/gamelift/latest/apireference/API_UpdateGameSessionQueue.html\">UpdateGameSessionQueue</a> | <a href=\"https://docs.aws.amazon.com/gamelift/latest/apireference/API_DeleteGameSessionQueue.html\">DeleteGameSessionQueue</a> | <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets\">All APIs by task</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.CreateGameSessionQueue"
						}
					}
				},
				{
					"name": "Create Location",
					"value": "Create Location",
					"action": "Create Location",
					"description": "Creates a custom location for use in an Anywhere fleet.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.CreateLocation"
						}
					}
				},
				{
					"name": "Create Matchmaking Configuration",
					"value": "Create Matchmaking Configuration",
					"action": "Create Matchmaking Configuration",
					"description": "<p>Defines a new matchmaking configuration for use with FlexMatch. Whether your are using FlexMatch with Amazon GameLift hosting or as a standalone matchmaking service, the matchmaking configuration sets out rules for matching players and forming teams. If you're also using Amazon GameLift hosting, it defines how to start game sessions for each match. Your matchmaking system can use multiple configurations to handle different game scenarios. All matchmaking requests identify the matchmaking configuration to use and provide player attributes consistent with that configuration. </p> <p>To create a matchmaking configuration, you must provide the following: configuration name and FlexMatch mode (with or without Amazon GameLift hosting); a rule set that specifies how to evaluate players and find acceptable matches; whether player acceptance is required; and the maximum time allowed for a matchmaking attempt. When using FlexMatch with Amazon GameLift hosting, you also need to identify the game session queue to use when starting a game session for the match.</p> <p>In addition, you must set up an Amazon Simple Notification Service topic to receive matchmaking notifications. Provide the topic ARN in the matchmaking configuration.</p> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-configuration.html\"> Design a FlexMatch matchmaker</a> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-notification.html\"> Set up FlexMatch event notification</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.CreateMatchmakingConfiguration"
						}
					}
				},
				{
					"name": "Create Matchmaking Rule Set",
					"value": "Create Matchmaking Rule Set",
					"action": "Create Matchmaking Rule Set",
					"description": "<p>Creates a new rule set for FlexMatch matchmaking. A rule set describes the type of match to create, such as the number and size of teams. It also sets the parameters for acceptable player matches, such as minimum skill level or character type.</p> <p>To create a matchmaking rule set, provide unique rule set name and the rule set body in JSON format. Rule sets must be defined in the same Region as the matchmaking configuration they are used with.</p> <p>Since matchmaking rule sets cannot be edited, it is a good idea to check the rule set syntax using <a href=\"https://docs.aws.amazon.com/gamelift/latest/apireference/API_ValidateMatchmakingRuleSet.html\">ValidateMatchmakingRuleSet</a> before creating a new rule set.</p> <p> <b>Learn more</b> </p> <ul> <li> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-rulesets.html\">Build a rule set</a> </p> </li> <li> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-configuration.html\">Design a matchmaker</a> </p> </li> <li> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-intro.html\">Matchmaking with FlexMatch</a> </p> </li> </ul>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.CreateMatchmakingRuleSet"
						}
					}
				},
				{
					"name": "Create Player Session",
					"value": "Create Player Session",
					"action": "Create Player Session",
					"description": "<p>Reserves an open player slot in a game session for a player. New player sessions can be created in any game session with an open slot that is in <code>ACTIVE</code> status and has a player creation policy of <code>ACCEPT_ALL</code>. You can add a group of players to a game session with <a href=\"https://docs.aws.amazon.com/gamelift/latest/apireference/API_CreatePlayerSessions.html\">CreatePlayerSessions</a> . </p> <p>To create a player session, specify a game session ID, player ID, and optionally a set of player data. </p> <p>If successful, a slot is reserved in the game session for the player and a new <code>PlayerSessions</code> object is returned with a player session ID. The player references the player session ID when sending a connection request to the game session, and the game server can use it to validate the player reservation with the Amazon GameLift service. Player sessions cannot be updated. </p> <p>The maximum number of players per game session is 200. It is not adjustable. </p> <p> <b>Related actions</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets\">All APIs by task</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.CreatePlayerSession"
						}
					}
				},
				{
					"name": "Create Player Sessions",
					"value": "Create Player Sessions",
					"action": "Create Player Sessions",
					"description": "<p>Reserves open slots in a game session for a group of players. New player sessions can be created in any game session with an open slot that is in <code>ACTIVE</code> status and has a player creation policy of <code>ACCEPT_ALL</code>. To add a single player to a game session, use <a href=\"https://docs.aws.amazon.com/gamelift/latest/apireference/API_CreatePlayerSession.html\">CreatePlayerSession</a> </p> <p>To create player sessions, specify a game session ID and a list of player IDs. Optionally, provide a set of player data for each player ID. </p> <p>If successful, a slot is reserved in the game session for each player, and new <code>PlayerSession</code> objects are returned with player session IDs. Each player references their player session ID when sending a connection request to the game session, and the game server can use it to validate the player reservation with the Amazon GameLift service. Player sessions cannot be updated.</p> <p>The maximum number of players per game session is 200. It is not adjustable. </p> <p> <b>Related actions</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets\">All APIs by task</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.CreatePlayerSessions"
						}
					}
				},
				{
					"name": "Create Script",
					"value": "Create Script",
					"action": "Create Script",
					"description": "<p>Creates a new script record for your Realtime Servers script. Realtime scripts are JavaScript that provide configuration settings and optional custom game logic for your game. The script is deployed when you create a Realtime Servers fleet to host your game sessions. Script logic is executed during an active game session. </p> <p>To create a new script record, specify a script name and provide the script file(s). The script files and all dependencies must be zipped into a single file. You can pull the zip file from either of these locations: </p> <ul> <li> <p>A locally available directory. Use the <i>ZipFile</i> parameter for this option.</p> </li> <li> <p>An Amazon Simple Storage Service (Amazon S3) bucket under your Amazon Web Services account. Use the <i>StorageLocation</i> parameter for this option. You'll need to have an Identity Access Management (IAM) role that allows the Amazon GameLift service to access your S3 bucket. </p> </li> </ul> <p>If the call is successful, a new script record is created with a unique script ID. If the script file is provided as a local file, the file is uploaded to an Amazon GameLift-owned S3 bucket and the script record's storage location reflects this location. If the script file is provided as an S3 bucket, Amazon GameLift accesses the file at this storage location as needed for deployment.</p> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/realtime-intro.html\">Amazon GameLift Realtime Servers</a> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/setting-up-role.html\">Set Up a Role for Amazon GameLift Access</a> </p> <p> <b>Related actions</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets\">All APIs by task</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.CreateScript"
						}
					}
				},
				{
					"name": "Create Vpc Peering Authorization",
					"value": "Create Vpc Peering Authorization",
					"action": "Create Vpc Peering Authorization",
					"description": "<p>Requests authorization to create or delete a peer connection between the VPC for your Amazon GameLift fleet and a virtual private cloud (VPC) in your Amazon Web Services account. VPC peering enables the game servers on your fleet to communicate directly with other Amazon Web Services resources. After you've received authorization, use <a href=\"https://docs.aws.amazon.com/gamelift/latest/apireference/API_CreateVpcPeeringConnection.html\">CreateVpcPeeringConnection</a> to establish the peering connection. For more information, see <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/vpc-peering.html\">VPC Peering with Amazon GameLift Fleets</a>.</p> <p>You can peer with VPCs that are owned by any Amazon Web Services account you have access to, including the account that you use to manage your Amazon GameLift fleets. You cannot peer with VPCs that are in different Regions.</p> <p>To request authorization to create a connection, call this operation from the Amazon Web Services account with the VPC that you want to peer to your Amazon GameLift fleet. For example, to enable your game servers to retrieve data from a DynamoDB table, use the account that manages that DynamoDB resource. Identify the following values: (1) The ID of the VPC that you want to peer with, and (2) the ID of the Amazon Web Services account that you use to manage Amazon GameLift. If successful, VPC peering is authorized for the specified VPC. </p> <p>To request authorization to delete a connection, call this operation from the Amazon Web Services account with the VPC that is peered with your Amazon GameLift fleet. Identify the following values: (1) VPC ID that you want to delete the peering connection for, and (2) ID of the Amazon Web Services account that you use to manage Amazon GameLift. </p> <p>The authorization remains valid for 24 hours unless it is canceled. You must create or delete the peering connection while the authorization is valid. </p> <p> <b>Related actions</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets\">All APIs by task</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.CreateVpcPeeringAuthorization"
						}
					}
				},
				{
					"name": "Create Vpc Peering Connection",
					"value": "Create Vpc Peering Connection",
					"action": "Create Vpc Peering Connection",
					"description": "<p>Establishes a VPC peering connection between a virtual private cloud (VPC) in an Amazon Web Services account with the VPC for your Amazon GameLift fleet. VPC peering enables the game servers on your fleet to communicate directly with other Amazon Web Services resources. You can peer with VPCs in any Amazon Web Services account that you have access to, including the account that you use to manage your Amazon GameLift fleets. You cannot peer with VPCs that are in different Regions. For more information, see <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/vpc-peering.html\">VPC Peering with Amazon GameLift Fleets</a>.</p> <p>Before calling this operation to establish the peering connection, you first need to use <a href=\"https://docs.aws.amazon.com/gamelift/latest/apireference/API_CreateVpcPeeringAuthorization.html\">CreateVpcPeeringAuthorization</a> and identify the VPC you want to peer with. Once the authorization for the specified VPC is issued, you have 24 hours to establish the connection. These two operations handle all tasks necessary to peer the two VPCs, including acceptance, updating routing tables, etc. </p> <p>To establish the connection, call this operation from the Amazon Web Services account that is used to manage the Amazon GameLift fleets. Identify the following values: (1) The ID of the fleet you want to be enable a VPC peering connection for; (2) The Amazon Web Services account with the VPC that you want to peer with; and (3) The ID of the VPC you want to peer with. This operation is asynchronous. If successful, a connection request is created. You can use continuous polling to track the request's status using <a href=\"https://docs.aws.amazon.com/gamelift/latest/apireference/API_DescribeVpcPeeringConnections.html\">DescribeVpcPeeringConnections</a> , or by monitoring fleet events for success or failure using <a href=\"https://docs.aws.amazon.com/gamelift/latest/apireference/API_DescribeFleetEvents.html\">DescribeFleetEvents</a> . </p> <p> <b>Related actions</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets\">All APIs by task</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.CreateVpcPeeringConnection"
						}
					}
				},
				{
					"name": "Delete Alias",
					"value": "Delete Alias",
					"action": "Delete Alias",
					"description": "<p>Deletes an alias. This operation removes all record of the alias. Game clients attempting to access a server process using the deleted alias receive an error. To delete an alias, specify the alias ID to be deleted.</p> <p> <b>Related actions</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets\">All APIs by task</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.DeleteAlias"
						}
					}
				},
				{
					"name": "Delete Build",
					"value": "Delete Build",
					"action": "Delete Build",
					"description": "<p>Deletes a build. This operation permanently deletes the build resource and any uploaded build files. Deleting a build does not affect the status of any active fleets using the build, but you can no longer create new fleets with the deleted build.</p> <p>To delete a build, specify the build ID. </p> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-build-intro.html\"> Upload a Custom Server Build</a> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets\">All APIs by task</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.DeleteBuild"
						}
					}
				},
				{
					"name": "Delete Fleet",
					"value": "Delete Fleet",
					"action": "Delete Fleet",
					"description": "<p>Deletes all resources and information related a fleet. Any current fleet instances, including those in remote locations, are shut down. You don't need to call <code>DeleteFleetLocations</code> separately.</p> <note> <p>If the fleet being deleted has a VPC peering connection, you first need to get a valid authorization (good for 24 hours) by calling <a href=\"https://docs.aws.amazon.com/gamelift/latest/apireference/API_CreateVpcPeeringAuthorization.html\">CreateVpcPeeringAuthorization</a>. You do not need to explicitly delete the VPC peering connection.</p> </note> <p>To delete a fleet, specify the fleet ID to be terminated. During the deletion process the fleet status is changed to <code>DELETING</code>. When completed, the status switches to <code>TERMINATED</code> and the fleet event <code>FLEET_DELETED</code> is sent.</p> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-intro.html\">Setting up Amazon GameLift Fleets</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.DeleteFleet"
						}
					}
				},
				{
					"name": "Delete Fleet Locations",
					"value": "Delete Fleet Locations",
					"action": "Delete Fleet Locations",
					"description": "<p>Removes locations from a multi-location fleet. When deleting a location, all game server process and all instances that are still active in the location are shut down. </p> <p>To delete fleet locations, identify the fleet ID and provide a list of the locations to be deleted. </p> <p>If successful, GameLift sets the location status to <code>DELETING</code>, and begins to shut down existing server processes and terminate instances in each location being deleted. When completed, the location status changes to <code>TERMINATED</code>.</p> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-intro.html\">Setting up Amazon GameLift fleets</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.DeleteFleetLocations"
						}
					}
				},
				{
					"name": "Delete Game Server Group",
					"value": "Delete Game Server Group",
					"action": "Delete Game Server Group",
					"description": "<p> <b>This operation is used with the Amazon GameLift FleetIQ solution and game server groups.</b> </p> <p>Terminates a game server group and permanently deletes the game server group record. You have several options for how these resources are impacted when deleting the game server group. Depending on the type of delete operation selected, this operation might affect these resources:</p> <ul> <li> <p>The game server group</p> </li> <li> <p>The corresponding Auto Scaling group</p> </li> <li> <p>All game servers that are currently running in the group</p> </li> </ul> <p>To delete a game server group, identify the game server group to delete and specify the type of delete operation to initiate. Game server groups can only be deleted if they are in <code>ACTIVE</code> or <code>ERROR</code> status.</p> <p>If the delete request is successful, a series of operations are kicked off. The game server group status is changed to <code>DELETE_SCHEDULED</code>, which prevents new game servers from being registered and stops automatic scaling activity. Once all game servers in the game server group are deregistered, Amazon GameLift FleetIQ can begin deleting resources. If any of the delete operations fail, the game server group is placed in <code>ERROR</code> status.</p> <p>Amazon GameLift FleetIQ emits delete events to Amazon CloudWatch.</p> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/fleetiqguide/gsg-intro.html\">Amazon GameLift FleetIQ Guide</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.DeleteGameServerGroup"
						}
					}
				},
				{
					"name": "Delete Game Session Queue",
					"value": "Delete Game Session Queue",
					"action": "Delete Game Session Queue",
					"description": "Deletes a game session queue. Once a queue is successfully deleted, unfulfilled <a href=\"https://docs.aws.amazon.com/gamelift/latest/apireference/API_StartGameSessionPlacement.html\">StartGameSessionPlacement</a> requests that reference the queue will fail. To delete a queue, specify the queue name.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.DeleteGameSessionQueue"
						}
					}
				},
				{
					"name": "Delete Location",
					"value": "Delete Location",
					"action": "Delete Location",
					"description": "<p>Deletes a custom location.</p> <p>Before deleting a custom location, review any fleets currently using the custom location and deregister the location if it is in use. For more information see, <a href=\"https://docs.aws.amazon.com/gamelift/latest/apireference/API_DeregisterCompute.html\">DeregisterCompute</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.DeleteLocation"
						}
					}
				},
				{
					"name": "Delete Matchmaking Configuration",
					"value": "Delete Matchmaking Configuration",
					"action": "Delete Matchmaking Configuration",
					"description": "Permanently removes a FlexMatch matchmaking configuration. To delete, specify the configuration name. A matchmaking configuration cannot be deleted if it is being used in any active matchmaking tickets.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.DeleteMatchmakingConfiguration"
						}
					}
				},
				{
					"name": "Delete Matchmaking Rule Set",
					"value": "Delete Matchmaking Rule Set",
					"action": "Delete Matchmaking Rule Set",
					"description": "<p>Deletes an existing matchmaking rule set. To delete the rule set, provide the rule set name. Rule sets cannot be deleted if they are currently being used by a matchmaking configuration. </p> <p> <b>Learn more</b> </p> <ul> <li> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-rulesets.html\">Build a rule set</a> </p> </li> </ul>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.DeleteMatchmakingRuleSet"
						}
					}
				},
				{
					"name": "Delete Scaling Policy",
					"value": "Delete Scaling Policy",
					"action": "Delete Scaling Policy",
					"description": "<p>Deletes a fleet scaling policy. Once deleted, the policy is no longer in force and Amazon GameLift removes all record of it. To delete a scaling policy, specify both the scaling policy name and the fleet ID it is associated with.</p> <p>To temporarily suspend scaling policies, use <a href=\"https://docs.aws.amazon.com/gamelift/latest/apireference/API_StopFleetActions.html\">StopFleetActions</a>. This operation suspends all policies for the fleet.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.DeleteScalingPolicy"
						}
					}
				},
				{
					"name": "Delete Script",
					"value": "Delete Script",
					"action": "Delete Script",
					"description": "<p>Deletes a Realtime script. This operation permanently deletes the script record. If script files were uploaded, they are also deleted (files stored in an S3 bucket are not deleted). </p> <p>To delete a script, specify the script ID. Before deleting a script, be sure to terminate all fleets that are deployed with the script being deleted. Fleet instances periodically check for script updates, and if the script record no longer exists, the instance will go into an error state and be unable to host game sessions.</p> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/realtime-intro.html\">Amazon GameLift Realtime Servers</a> </p> <p> <b>Related actions</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets\">All APIs by task</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.DeleteScript"
						}
					}
				},
				{
					"name": "Delete Vpc Peering Authorization",
					"value": "Delete Vpc Peering Authorization",
					"action": "Delete Vpc Peering Authorization",
					"description": "<p>Cancels a pending VPC peering authorization for the specified VPC. If you need to delete an existing VPC peering connection, use <a href=\"https://docs.aws.amazon.com/gamelift/latest/apireference/API_DeleteVpcPeeringConnection.html\">DeleteVpcPeeringConnection</a>.</p> <p> <b>Related actions</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets\">All APIs by task</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.DeleteVpcPeeringAuthorization"
						}
					}
				},
				{
					"name": "Delete Vpc Peering Connection",
					"value": "Delete Vpc Peering Connection",
					"action": "Delete Vpc Peering Connection",
					"description": "<p>Removes a VPC peering connection. To delete the connection, you must have a valid authorization for the VPC peering connection that you want to delete.. </p> <p>Once a valid authorization exists, call this operation from the Amazon Web Services account that is used to manage the Amazon GameLift fleets. Identify the connection to delete by the connection ID and fleet ID. If successful, the connection is removed. </p> <p> <b>Related actions</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets\">All APIs by task</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.DeleteVpcPeeringConnection"
						}
					}
				},
				{
					"name": "Deregister Compute",
					"value": "Deregister Compute",
					"action": "Deregister Compute",
					"description": "Removes a compute resource from the specified fleet. Deregister your compute resources before you delete the compute.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.DeregisterCompute"
						}
					}
				},
				{
					"name": "Deregister Game Server",
					"value": "Deregister Game Server",
					"action": "Deregister Game Server",
					"description": "<p> <b>This operation is used with the Amazon GameLift FleetIQ solution and game server groups.</b> </p> <p>Removes the game server from a game server group. As a result of this operation, the deregistered game server can no longer be claimed and will not be returned in a list of active game servers. </p> <p>To deregister a game server, specify the game server group and game server ID. If successful, this operation emits a CloudWatch event with termination timestamp and reason.</p> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/fleetiqguide/gsg-intro.html\">Amazon GameLift FleetIQ Guide</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.DeregisterGameServer"
						}
					}
				},
				{
					"name": "Describe Alias",
					"value": "Describe Alias",
					"action": "Describe Alias",
					"description": "<p>Retrieves properties for an alias. This operation returns all alias metadata and settings. To get an alias's target fleet ID only, use <code>ResolveAlias</code>. </p> <p>To get alias properties, specify the alias ID. If successful, the requested alias record is returned.</p> <p> <b>Related actions</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets\">All APIs by task</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.DescribeAlias"
						}
					}
				},
				{
					"name": "Describe Build",
					"value": "Describe Build",
					"action": "Describe Build",
					"description": "<p>Retrieves properties for a custom game build. To request a build resource, specify a build ID. If successful, an object containing the build properties is returned.</p> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-build-intro.html\"> Upload a Custom Server Build</a> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets\">All APIs by task</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.DescribeBuild"
						}
					}
				},
				{
					"name": "Describe Compute",
					"value": "Describe Compute",
					"action": "Describe Compute",
					"description": "Retrieves properties for a compute resource. To request a compute resource specify the fleet ID and compute name. If successful, Amazon GameLift returns an object containing the build properties.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.DescribeCompute"
						}
					}
				},
				{
					"name": "Describe EC 2 Instance Limits",
					"value": "Describe EC 2 Instance Limits",
					"action": "Describe EC 2 Instance Limits",
					"description": "<p>Retrieves the instance limits and current utilization for an Amazon Web Services Region or location. Instance limits control the number of instances, per instance type, per location, that your Amazon Web Services account can use. Learn more at <a href=\"http://aws.amazon.com/ec2/instance-types/\">Amazon EC2 Instance Types</a>. The information returned includes the maximum number of instances allowed and your account's current usage across all fleets. This information can affect your ability to scale your Amazon GameLift fleets. You can request a limit increase for your account by using the <b>Service limits</b> page in the Amazon GameLift console.</p> <p>Instance limits differ based on whether the instances are deployed in a fleet's home Region or in a remote location. For remote locations, limits also differ based on the combination of home Region and remote location. All requests must specify an Amazon Web Services Region (either explicitly or as your default settings). To get the limit for a remote location, you must also specify the location. For example, the following requests all return different results: </p> <ul> <li> <p>Request specifies the Region <code>ap-northeast-1</code> with no location. The result is limits and usage data on all instance types that are deployed in <code>us-east-2</code>, by all of the fleets that reside in <code>ap-northeast-1</code>. </p> </li> <li> <p>Request specifies the Region <code>us-east-1</code> with location <code>ca-central-1</code>. The result is limits and usage data on all instance types that are deployed in <code>ca-central-1</code>, by all of the fleets that reside in <code>us-east-2</code>. These limits do not affect fleets in any other Regions that deploy instances to <code>ca-central-1</code>.</p> </li> <li> <p>Request specifies the Region <code>eu-west-1</code> with location <code>ca-central-1</code>. The result is limits and usage data on all instance types that are deployed in <code>ca-central-1</code>, by all of the fleets that reside in <code>eu-west-1</code>.</p> </li> </ul> <p>This operation can be used in the following ways:</p> <ul> <li> <p>To get limit and usage data for all instance types that are deployed in an Amazon Web Services Region by fleets that reside in the same Region: Specify the Region only. Optionally, specify a single instance type to retrieve information for.</p> </li> <li> <p>To get limit and usage data for all instance types that are deployed to a remote location by fleets that reside in different Amazon Web Services Region: Provide both the Amazon Web Services Region and the remote location. Optionally, specify a single instance type to retrieve information for.</p> </li> </ul> <p>If successful, an <code>EC2InstanceLimits</code> object is returned with limits and usage data for each requested instance type.</p> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-intro.html\">Setting up Amazon GameLift fleets</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.DescribeEC2InstanceLimits"
						}
					}
				},
				{
					"name": "Describe Fleet Attributes",
					"value": "Describe Fleet Attributes",
					"action": "Describe Fleet Attributes",
					"description": "<p>Retrieves core fleet-wide properties, including the computing hardware and deployment configuration for all instances in the fleet.</p> <p>This operation can be used in the following ways: </p> <ul> <li> <p>To get attributes for one or more specific fleets, provide a list of fleet IDs or fleet ARNs. </p> </li> <li> <p>To get attributes for all fleets, do not provide a fleet identifier. </p> </li> </ul> <p>When requesting attributes for multiple fleets, use the pagination parameters to retrieve results as a set of sequential pages. </p> <p>If successful, a <code>FleetAttributes</code> object is returned for each fleet requested, unless the fleet identifier is not found. </p> <note> <p>Some API operations limit the number of fleet IDs that allowed in one request. If a request exceeds this limit, the request fails and the error message contains the maximum allowed number.</p> </note> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-intro.html\">Setting up Amazon GameLift fleets</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.DescribeFleetAttributes"
						}
					}
				},
				{
					"name": "Describe Fleet Capacity",
					"value": "Describe Fleet Capacity",
					"action": "Describe Fleet Capacity",
					"description": "<p>Retrieves the resource capacity settings for one or more fleets. The data returned includes the current fleet capacity (number of EC2 instances), and settings that can control how capacity scaling. For fleets with remote locations, this operation retrieves data for the fleet's home Region only.</p> <p>This operation can be used in the following ways: </p> <ul> <li> <p>To get capacity data for one or more specific fleets, provide a list of fleet IDs or fleet ARNs. </p> </li> <li> <p>To get capacity data for all fleets, do not provide a fleet identifier. </p> </li> </ul> <p>When requesting multiple fleets, use the pagination parameters to retrieve results as a set of sequential pages. </p> <p>If successful, a <code>FleetCapacity</code> object is returned for each requested fleet ID. Each FleetCapacity object includes a <code>Location</code> property, which is set to the fleet's home Region. When a list of fleet IDs is provided, attribute objects are returned only for fleets that currently exist.</p> <note> <p>Some API operations may limit the number of fleet IDs that are allowed in one request. If a request exceeds this limit, the request fails and the error message includes the maximum allowed.</p> </note> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-intro.html\">Setting up Amazon GameLift fleets</a> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/monitoring-cloudwatch.html#gamelift-metrics-fleet\">GameLift metrics for fleets</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.DescribeFleetCapacity"
						}
					}
				},
				{
					"name": "Describe Fleet Events",
					"value": "Describe Fleet Events",
					"action": "Describe Fleet Events",
					"description": "<p>Retrieves entries from a fleet's event log. Fleet events are initiated by changes in status, such as during fleet creation and termination, changes in capacity, etc. If a fleet has multiple locations, events are also initiated by changes to status and capacity in remote locations. </p> <p>You can specify a time range to limit the result set. Use the pagination parameters to retrieve results as a set of sequential pages. </p> <p>If successful, a collection of event log entries matching the request are returned.</p> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-intro.html\">Setting up Amazon GameLift fleets</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.DescribeFleetEvents"
						}
					}
				},
				{
					"name": "Describe Fleet Location Attributes",
					"value": "Describe Fleet Location Attributes",
					"action": "Describe Fleet Location Attributes",
					"description": "<p>Retrieves information on a fleet's remote locations, including life-cycle status and any suspended fleet activity. </p> <p>This operation can be used in the following ways: </p> <ul> <li> <p>To get data for specific locations, provide a fleet identifier and a list of locations. Location data is returned in the order that it is requested. </p> </li> <li> <p>To get data for all locations, provide a fleet identifier only. Location data is returned in no particular order. </p> </li> </ul> <p>When requesting attributes for multiple locations, use the pagination parameters to retrieve results as a set of sequential pages. </p> <p>If successful, a <code>LocationAttributes</code> object is returned for each requested location. If the fleet does not have a requested location, no information is returned. This operation does not return the home Region. To get information on a fleet's home Region, call <code>DescribeFleetAttributes</code>.</p> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-intro.html\">Setting up Amazon GameLift fleets</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.DescribeFleetLocationAttributes"
						}
					}
				},
				{
					"name": "Describe Fleet Location Capacity",
					"value": "Describe Fleet Location Capacity",
					"action": "Describe Fleet Location Capacity",
					"description": "<p>Retrieves the resource capacity settings for a fleet location. The data returned includes the current capacity (number of EC2 instances) and some scaling settings for the requested fleet location. Use this operation to retrieve capacity information for a fleet's remote location or home Region (you can also retrieve home Region capacity by calling <code>DescribeFleetCapacity</code>).</p> <p>To retrieve capacity data, identify a fleet and location. </p> <p>If successful, a <code>FleetCapacity</code> object is returned for the requested fleet location. </p> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-intro.html\">Setting up Amazon GameLift fleets</a> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/monitoring-cloudwatch.html#gamelift-metrics-fleet\">GameLift metrics for fleets</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.DescribeFleetLocationCapacity"
						}
					}
				},
				{
					"name": "Describe Fleet Location Utilization",
					"value": "Describe Fleet Location Utilization",
					"action": "Describe Fleet Location Utilization",
					"description": "<p>Retrieves current usage data for a fleet location. Utilization data provides a snapshot of current game hosting activity at the requested location. Use this operation to retrieve utilization information for a fleet's remote location or home Region (you can also retrieve home Region utilization by calling <code>DescribeFleetUtilization</code>).</p> <p>To retrieve utilization data, identify a fleet and location. </p> <p>If successful, a <code>FleetUtilization</code> object is returned for the requested fleet location. </p> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-intro.html\">Setting up Amazon GameLift fleets</a> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/monitoring-cloudwatch.html#gamelift-metrics-fleet\">GameLift metrics for fleets</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.DescribeFleetLocationUtilization"
						}
					}
				},
				{
					"name": "Describe Fleet Port Settings",
					"value": "Describe Fleet Port Settings",
					"action": "Describe Fleet Port Settings",
					"description": "<p>Retrieves a fleet's inbound connection permissions. Connection permissions specify the range of IP addresses and port settings that incoming traffic can use to access server processes in the fleet. Game sessions that are running on instances in the fleet must use connections that fall in this range.</p> <p>This operation can be used in the following ways: </p> <ul> <li> <p>To retrieve the inbound connection permissions for a fleet, identify the fleet's unique identifier. </p> </li> <li> <p>To check the status of recent updates to a fleet remote location, specify the fleet ID and a location. Port setting updates can take time to propagate across all locations. </p> </li> </ul> <p>If successful, a set of <code>IpPermission</code> objects is returned for the requested fleet ID. When a location is specified, a pending status is included. If the requested fleet has been deleted, the result set is empty.</p> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-intro.html\">Setting up Amazon GameLift fleets</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.DescribeFleetPortSettings"
						}
					}
				},
				{
					"name": "Describe Fleet Utilization",
					"value": "Describe Fleet Utilization",
					"action": "Describe Fleet Utilization",
					"description": "<p>Retrieves utilization statistics for one or more fleets. Utilization data provides a snapshot of how the fleet's hosting resources are currently being used. For fleets with remote locations, this operation retrieves data for the fleet's home Region only. See <a href=\"https://docs.aws.amazon.com/gamelift/latest/apireference/API_DescribeFleetLocationUtilization.html\">DescribeFleetLocationUtilization</a> to get utilization statistics for a fleet's remote locations.</p> <p>This operation can be used in the following ways: </p> <ul> <li> <p>To get utilization data for one or more specific fleets, provide a list of fleet IDs or fleet ARNs. </p> </li> <li> <p>To get utilization data for all fleets, do not provide a fleet identifier. </p> </li> </ul> <p>When requesting multiple fleets, use the pagination parameters to retrieve results as a set of sequential pages. </p> <p>If successful, a <a href=\"https://docs.aws.amazon.com/gamelift/latest/apireference/API_FleetUtilization.html\">FleetUtilization</a> object is returned for each requested fleet ID, unless the fleet identifier is not found. Each fleet utilization object includes a <code>Location</code> property, which is set to the fleet's home Region. </p> <note> <p>Some API operations may limit the number of fleet IDs allowed in one request. If a request exceeds this limit, the request fails and the error message includes the maximum allowed.</p> </note> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-intro.html\">Setting up Amazon GameLift Fleets</a> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/monitoring-cloudwatch.html#gamelift-metrics-fleet\">GameLift Metrics for Fleets</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.DescribeFleetUtilization"
						}
					}
				},
				{
					"name": "Describe Game Server",
					"value": "Describe Game Server",
					"action": "Describe Game Server",
					"description": "<p> <b>This operation is used with the Amazon GameLift FleetIQ solution and game server groups.</b> </p> <p>Retrieves information for a registered game server. Information includes game server status, health check info, and the instance that the game server is running on. </p> <p>To retrieve game server information, specify the game server ID. If successful, the requested game server object is returned. </p> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/fleetiqguide/gsg-intro.html\">Amazon GameLift FleetIQ Guide</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.DescribeGameServer"
						}
					}
				},
				{
					"name": "Describe Game Server Group",
					"value": "Describe Game Server Group",
					"action": "Describe Game Server Group",
					"description": "<p> <b>This operation is used with the Amazon GameLift FleetIQ solution and game server groups.</b> </p> <p>Retrieves information on a game server group. This operation returns only properties related to Amazon GameLift FleetIQ. To view or update properties for the corresponding Auto Scaling group, such as launch template, auto scaling policies, and maximum/minimum group size, access the Auto Scaling group directly.</p> <p>To get attributes for a game server group, provide a group name or ARN value. If successful, a <code>GameServerGroup</code> object is returned.</p> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/fleetiqguide/gsg-intro.html\">Amazon GameLift FleetIQ Guide</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.DescribeGameServerGroup"
						}
					}
				},
				{
					"name": "Describe Game Server Instances",
					"value": "Describe Game Server Instances",
					"action": "Describe Game Server Instances",
					"description": "<p> <b>This operation is used with the Amazon GameLift FleetIQ solution and game server groups.</b> </p> <p>Retrieves status information about the Amazon EC2 instances associated with a Amazon GameLift FleetIQ game server group. Use this operation to detect when instances are active or not available to host new game servers.</p> <p>To request status for all instances in the game server group, provide a game server group ID only. To request status for specific instances, provide the game server group ID and one or more instance IDs. Use the pagination parameters to retrieve results in sequential segments. If successful, a collection of <code>GameServerInstance</code> objects is returned. </p> <p>This operation is not designed to be called with every game server claim request; this practice can cause you to exceed your API limit, which results in errors. Instead, as a best practice, cache the results and refresh your cache no more than once every 10 seconds.</p> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/fleetiqguide/gsg-intro.html\">Amazon GameLift FleetIQ Guide</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.DescribeGameServerInstances"
						}
					}
				},
				{
					"name": "Describe Game Session Details",
					"value": "Describe Game Session Details",
					"action": "Describe Game Session Details",
					"description": "<p>Retrieves additional game session properties, including the game session protection policy in force, a set of one or more game sessions in a specific fleet location. You can optionally filter the results by current game session status.</p> <p>This operation can be used in the following ways: </p> <ul> <li> <p>To retrieve details for all game sessions that are currently running on all locations in a fleet, provide a fleet or alias ID, with an optional status filter. This approach returns details from the fleet's home Region and all remote locations.</p> </li> <li> <p>To retrieve details for all game sessions that are currently running on a specific fleet location, provide a fleet or alias ID and a location name, with optional status filter. The location can be the fleet's home Region or any remote location.</p> </li> <li> <p>To retrieve details for a specific game session, provide the game session ID. This approach looks for the game session ID in all fleets that reside in the Amazon Web Services Region defined in the request.</p> </li> </ul> <p>Use the pagination parameters to retrieve results as a set of sequential pages. </p> <p>If successful, a <code>GameSessionDetail</code> object is returned for each game session that matches the request.</p> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-client-api.html#gamelift-sdk-client-api-find\">Find a game session</a> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets\">All APIs by task</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.DescribeGameSessionDetails"
						}
					}
				},
				{
					"name": "Describe Game Session Placement",
					"value": "Describe Game Session Placement",
					"action": "Describe Game Session Placement",
					"description": "<p>Retrieves information, including current status, about a game session placement request. </p> <p>To get game session placement details, specify the placement ID.</p> <p>This operation is not designed to be continually called to track game session status. This practice can cause you to exceed your API limit, which results in errors. Instead, you must configure configure an Amazon Simple Notification Service (SNS) topic to receive notifications from FlexMatch or queues. Continuously polling with <code>DescribeGameSessionPlacement</code> should only be used for games in development with low game session usage. </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.DescribeGameSessionPlacement"
						}
					}
				},
				{
					"name": "Describe Game Session Queues",
					"value": "Describe Game Session Queues",
					"action": "Describe Game Session Queues",
					"description": "<p>Retrieves the properties for one or more game session queues. When requesting multiple queues, use the pagination parameters to retrieve results as a set of sequential pages. When specifying a list of queues, objects are returned only for queues that currently exist in the Region.</p> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/queues-console.html\"> View Your Queues</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.DescribeGameSessionQueues"
						}
					}
				},
				{
					"name": "Describe Game Sessions",
					"value": "Describe Game Sessions",
					"action": "Describe Game Sessions",
					"description": "<p>Retrieves a set of one or more game sessions in a specific fleet location. You can optionally filter the results by current game session status.</p> <p>This operation can be used in the following ways: </p> <ul> <li> <p>To retrieve all game sessions that are currently running on all locations in a fleet, provide a fleet or alias ID, with an optional status filter. This approach returns all game sessions in the fleet's home Region and all remote locations.</p> </li> <li> <p>To retrieve all game sessions that are currently running on a specific fleet location, provide a fleet or alias ID and a location name, with optional status filter. The location can be the fleet's home Region or any remote location.</p> </li> <li> <p>To retrieve a specific game session, provide the game session ID. This approach looks for the game session ID in all fleets that reside in the Amazon Web Services Region defined in the request.</p> </li> </ul> <p>Use the pagination parameters to retrieve results as a set of sequential pages. </p> <p>If successful, a <code>GameSession</code> object is returned for each game session that matches the request.</p> <p>This operation is not designed to be continually called to track game session status. This practice can cause you to exceed your API limit, which results in errors. Instead, you must configure an Amazon Simple Notification Service (SNS) topic to receive notifications from FlexMatch or queues. Continuously polling with <code>DescribeGameSessions</code> should only be used for games in development with low game session usage. </p> <p> <i>Available in Amazon GameLift Local.</i> </p> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-client-api.html#gamelift-sdk-client-api-find\">Find a game session</a> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets\">All APIs by task</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.DescribeGameSessions"
						}
					}
				},
				{
					"name": "Describe Instances",
					"value": "Describe Instances",
					"action": "Describe Instances",
					"description": "<p>Retrieves information about a fleet's instances, including instance IDs, connection data, and status. </p> <p>This operation can be used in the following ways:</p> <ul> <li> <p>To get information on all instances that are deployed to a fleet's home Region, provide the fleet ID.</p> </li> <li> <p>To get information on all instances that are deployed to a fleet's remote location, provide the fleet ID and location name.</p> </li> <li> <p>To get information on a specific instance in a fleet, provide the fleet ID and instance ID.</p> </li> </ul> <p>Use the pagination parameters to retrieve results as a set of sequential pages. </p> <p>If successful, an <code>Instance</code> object is returned for each requested instance. Instances are not returned in any particular order. </p> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-remote-access.html\">Remotely Access Fleet Instances</a> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-creating-debug.html\">Debug Fleet Issues</a> </p> <p> <b>Related actions</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets\">All APIs by task</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.DescribeInstances"
						}
					}
				},
				{
					"name": "Describe Matchmaking",
					"value": "Describe Matchmaking",
					"action": "Describe Matchmaking",
					"description": "<p>Retrieves one or more matchmaking tickets. Use this operation to retrieve ticket information, including--after a successful match is made--connection information for the resulting new game session. </p> <p>To request matchmaking tickets, provide a list of up to 10 ticket IDs. If the request is successful, a ticket object is returned for each requested ID that currently exists.</p> <p>This operation is not designed to be continually called to track matchmaking ticket status. This practice can cause you to exceed your API limit, which results in errors. Instead, as a best practice, set up an Amazon Simple Notification Service to receive notifications, and provide the topic ARN in the matchmaking configuration.</p> <p/> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-client.html\"> Add FlexMatch to a game client</a> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-notification.html\"> Set Up FlexMatch event notification</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.DescribeMatchmaking"
						}
					}
				},
				{
					"name": "Describe Matchmaking Configurations",
					"value": "Describe Matchmaking Configurations",
					"action": "Describe Matchmaking Configurations",
					"description": "<p>Retrieves the details of FlexMatch matchmaking configurations. </p> <p>This operation offers the following options: (1) retrieve all matchmaking configurations, (2) retrieve configurations for a specified list, or (3) retrieve all configurations that use a specified rule set name. When requesting multiple items, use the pagination parameters to retrieve results as a set of sequential pages. </p> <p>If successful, a configuration is returned for each requested name. When specifying a list of names, only configurations that currently exist are returned. </p> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/matchmaker-build.html\"> Setting up FlexMatch matchmakers</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.DescribeMatchmakingConfigurations"
						}
					}
				},
				{
					"name": "Describe Matchmaking Rule Sets",
					"value": "Describe Matchmaking Rule Sets",
					"action": "Describe Matchmaking Rule Sets",
					"description": "<p>Retrieves the details for FlexMatch matchmaking rule sets. You can request all existing rule sets for the Region, or provide a list of one or more rule set names. When requesting multiple items, use the pagination parameters to retrieve results as a set of sequential pages. If successful, a rule set is returned for each requested name. </p> <p> <b>Learn more</b> </p> <ul> <li> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-rulesets.html\">Build a rule set</a> </p> </li> </ul>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.DescribeMatchmakingRuleSets"
						}
					}
				},
				{
					"name": "Describe Player Sessions",
					"value": "Describe Player Sessions",
					"action": "Describe Player Sessions",
					"description": "<p>Retrieves properties for one or more player sessions. </p> <p>This action can be used in the following ways: </p> <ul> <li> <p>To retrieve a specific player session, provide the player session ID only.</p> </li> <li> <p>To retrieve all player sessions in a game session, provide the game session ID only.</p> </li> <li> <p>To retrieve all player sessions for a specific player, provide a player ID only.</p> </li> </ul> <p>To request player sessions, specify either a player session ID, game session ID, or player ID. You can filter this request by player session status. Use the pagination parameters to retrieve results as a set of sequential pages. </p> <p>If successful, a <code>PlayerSession</code> object is returned for each session that matches the request.</p> <p> <b>Related actions</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets\">All APIs by task</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.DescribePlayerSessions"
						}
					}
				},
				{
					"name": "Describe Runtime Configuration",
					"value": "Describe Runtime Configuration",
					"action": "Describe Runtime Configuration",
					"description": "<p>Retrieves a fleet's runtime configuration settings. The runtime configuration tells Amazon GameLift which server processes to run (and how) on each instance in the fleet.</p> <p>To get the runtime configuration that is currently in forces for a fleet, provide the fleet ID. </p> <p>If successful, a <code>RuntimeConfiguration</code> object is returned for the requested fleet. If the requested fleet has been deleted, the result set is empty.</p> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-intro.html\">Setting up Amazon GameLift fleets</a> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-multiprocess.html\">Running multiple processes on a fleet</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.DescribeRuntimeConfiguration"
						}
					}
				},
				{
					"name": "Describe Scaling Policies",
					"value": "Describe Scaling Policies",
					"action": "Describe Scaling Policies",
					"description": "<p>Retrieves all scaling policies applied to a fleet.</p> <p>To get a fleet's scaling policies, specify the fleet ID. You can filter this request by policy status, such as to retrieve only active scaling policies. Use the pagination parameters to retrieve results as a set of sequential pages. If successful, set of <code>ScalingPolicy</code> objects is returned for the fleet.</p> <p>A fleet may have all of its scaling policies suspended. This operation does not affect the status of the scaling policies, which remains ACTIVE.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.DescribeScalingPolicies"
						}
					}
				},
				{
					"name": "Describe Script",
					"value": "Describe Script",
					"action": "Describe Script",
					"description": "<p>Retrieves properties for a Realtime script. </p> <p>To request a script record, specify the script ID. If successful, an object containing the script properties is returned.</p> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/realtime-intro.html\">Amazon GameLift Realtime Servers</a> </p> <p> <b>Related actions</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets\">All APIs by task</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.DescribeScript"
						}
					}
				},
				{
					"name": "Describe Vpc Peering Authorizations",
					"value": "Describe Vpc Peering Authorizations",
					"action": "Describe Vpc Peering Authorizations",
					"description": "<p>Retrieves valid VPC peering authorizations that are pending for the Amazon Web Services account. This operation returns all VPC peering authorizations and requests for peering. This includes those initiated and received by this account. </p> <p> <b>Related actions</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets\">All APIs by task</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.DescribeVpcPeeringAuthorizations"
						}
					}
				},
				{
					"name": "Describe Vpc Peering Connections",
					"value": "Describe Vpc Peering Connections",
					"action": "Describe Vpc Peering Connections",
					"description": "<p>Retrieves information on VPC peering connections. Use this operation to get peering information for all fleets or for one specific fleet ID. </p> <p>To retrieve connection information, call this operation from the Amazon Web Services account that is used to manage the Amazon GameLift fleets. Specify a fleet ID or leave the parameter empty to retrieve all connection records. If successful, the retrieved information includes both active and pending connections. Active connections identify the IpV4 CIDR block that the VPC uses to connect. </p> <p> <b>Related actions</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets\">All APIs by task</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.DescribeVpcPeeringConnections"
						}
					}
				},
				{
					"name": "Get Compute Access",
					"value": "Get Compute Access",
					"action": "Get Compute Access",
					"description": "<p>Requests remote access to a fleet instance. Remote access is useful for debugging, gathering benchmarking data, or observing activity in real time. </p> <p>To remotely access an instance, you need credentials that match the operating system of the instance. For a Windows instance, Amazon GameLift returns a user name and password as strings for use with a Windows Remote Desktop client. For a Linux instance, Amazon GameLift returns a user name and RSA private key, also as strings, for use with an SSH client. The private key must be saved in the proper format to a <code>.pem</code> file before using. If you're making this request using the CLI, saving the secret can be handled as part of the <code>GetInstanceAccess</code> request, as shown in one of the examples for this operation. </p> <p>To request access to a specific instance, specify the IDs of both the instance and the fleet it belongs to.</p> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-remote-access.html\">Remotely Access Fleet Instances</a> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-creating-debug.html\">Debug Fleet Issues</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.GetComputeAccess"
						}
					}
				},
				{
					"name": "Get Compute Auth Token",
					"value": "Get Compute Auth Token",
					"action": "Get Compute Auth Token",
					"description": "Requests an authentication token from Amazon GameLift. The authentication token is used by your game server to authenticate with Amazon GameLift. Each authentication token has an expiration time. To continue using the compute resource to host your game server, regularly retrieve a new authorization token.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.GetComputeAuthToken"
						}
					}
				},
				{
					"name": "Get Game Session Log URL",
					"value": "Get Game Session Log URL",
					"action": "Get Game Session Log URL",
					"description": "<p>Retrieves the location of stored game session logs for a specified game session. When a game session is terminated, Amazon GameLift automatically stores the logs in Amazon S3 and retains them for 14 days. Use this URL to download the logs.</p> <note> <p>See the <a href=\"https://docs.aws.amazon.com/general/latest/gr/aws_service_limits.html#limits_gamelift\">Amazon Web Services Service Limits</a> page for maximum log file sizes. Log files that exceed this limit are not saved.</p> </note> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets\">All APIs by task</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.GetGameSessionLogUrl"
						}
					}
				},
				{
					"name": "Get Instance Access",
					"value": "Get Instance Access",
					"action": "Get Instance Access",
					"description": "<p>Requests remote access to a fleet instance. Remote access is useful for debugging, gathering benchmarking data, or observing activity in real time. </p> <p>To remotely access an instance, you need credentials that match the operating system of the instance. For a Windows instance, Amazon GameLift returns a user name and password as strings for use with a Windows Remote Desktop client. For a Linux instance, Amazon GameLift returns a user name and RSA private key, also as strings, for use with an SSH client. The private key must be saved in the proper format to a <code>.pem</code> file before using. If you're making this request using the CLI, saving the secret can be handled as part of the <code>GetInstanceAccess</code> request, as shown in one of the examples for this operation. </p> <p>To request access to a specific instance, specify the IDs of both the instance and the fleet it belongs to. You can retrieve a fleet's instance IDs by calling <a href=\"https://docs.aws.amazon.com/gamelift/latest/apireference/API_DescribeInstances.html\">DescribeInstances</a>. </p> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-remote-access.html\">Remotely Access Fleet Instances</a> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-creating-debug.html\">Debug Fleet Issues</a> </p> <p> <b>Related actions</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets\">All APIs by task</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.GetInstanceAccess"
						}
					}
				},
				{
					"name": "List Aliases",
					"value": "List Aliases",
					"action": "List Aliases",
					"description": "<p>Retrieves all aliases for this Amazon Web Services account. You can filter the result set by alias name and/or routing strategy type. Use the pagination parameters to retrieve results in sequential pages.</p> <note> <p>Returned aliases are not listed in any particular order.</p> </note> <p> <b>Related actions</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets\">All APIs by task</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.ListAliases"
						}
					}
				},
				{
					"name": "List Builds",
					"value": "List Builds",
					"action": "List Builds",
					"description": "<p>Retrieves build resources for all builds associated with the Amazon Web Services account in use. You can limit results to builds that are in a specific status by using the <code>Status</code> parameter. Use the pagination parameters to retrieve results in a set of sequential pages. </p> <note> <p>Build resources are not listed in any particular order.</p> </note> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-build-intro.html\"> Upload a Custom Server Build</a> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets\">All APIs by task</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.ListBuilds"
						}
					}
				},
				{
					"name": "List Compute",
					"value": "List Compute",
					"action": "List Compute",
					"description": "Retrieves all compute resources registered to a fleet in your Amazon Web Services account. You can filter the result set by location.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.ListCompute"
						}
					}
				},
				{
					"name": "List Fleets",
					"value": "List Fleets",
					"action": "List Fleets",
					"description": "<p>Retrieves a collection of fleet resources in an Amazon Web Services Region. You can call this operation to get fleets in a previously selected default Region (see <a href=\"https://docs.aws.amazon.com/credref/latest/refdocs/setting-global-region.html\">https://docs.aws.amazon.com/credref/latest/refdocs/setting-global-region.html</a>or specify a Region in your request. You can filter the result set to find only those fleets that are deployed with a specific build or script. For fleets that have multiple locations, this operation retrieves fleets based on their home Region only.</p> <p>This operation can be used in the following ways: </p> <ul> <li> <p>To get a list of all fleets in a Region, don't provide a build or script identifier. </p> </li> <li> <p>To get a list of all fleets where a specific custom game build is deployed, provide the build ID.</p> </li> <li> <p>To get a list of all Realtime Servers fleets with a specific configuration script, provide the script ID. </p> </li> </ul> <p>Use the pagination parameters to retrieve results as a set of sequential pages. </p> <p>If successful, a list of fleet IDs that match the request parameters is returned. A NextToken value is also returned if there are more result pages to retrieve.</p> <note> <p>Fleet resources are not listed in a particular order.</p> </note> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-intro.html\">Setting up Amazon GameLift fleets</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.ListFleets"
						}
					}
				},
				{
					"name": "List Game Server Groups",
					"value": "List Game Server Groups",
					"action": "List Game Server Groups",
					"description": "Lists a game server groups.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.ListGameServerGroups"
						}
					}
				},
				{
					"name": "List Game Servers",
					"value": "List Game Servers",
					"action": "List Game Servers",
					"description": "<p> <b>This operation is used with the Amazon GameLift FleetIQ solution and game server groups.</b> </p> <p>Retrieves information on all game servers that are currently active in a specified game server group. You can opt to sort the list by game server age. Use the pagination parameters to retrieve results in a set of sequential segments. </p> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/fleetiqguide/gsg-intro.html\">Amazon GameLift FleetIQ Guide</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.ListGameServers"
						}
					}
				},
				{
					"name": "List Locations",
					"value": "List Locations",
					"action": "List Locations",
					"description": "Lists all custom and Amazon Web Services locations.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.ListLocations"
						}
					}
				},
				{
					"name": "List Scripts",
					"value": "List Scripts",
					"action": "List Scripts",
					"description": "<p>Retrieves script records for all Realtime scripts that are associated with the Amazon Web Services account in use. </p> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/realtime-intro.html\">Amazon GameLift Realtime Servers</a> </p> <p> <b>Related actions</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets\">All APIs by task</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.ListScripts"
						}
					}
				},
				{
					"name": "List Tags For Resource",
					"value": "List Tags For Resource",
					"action": "List Tags For Resource",
					"description": "<p>Retrieves all tags assigned to a Amazon GameLift resource. Use resource tags to organize Amazon Web Services resources for a range of purposes. This operation handles the permissions necessary to manage tags for Amazon GameLift resources that support tagging.</p> <p>To list tags for a resource, specify the unique ARN value for the resource.</p> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html\">Tagging Amazon Web Services Resources</a> in the <i>Amazon Web Services General Reference</i> </p> <p> <a href=\"http://aws.amazon.com/answers/account-management/aws-tagging-strategies/\"> Amazon Web Services Tagging Strategies</a> </p> <p> <b>Related actions</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets\">All APIs by task</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.ListTagsForResource"
						}
					}
				},
				{
					"name": "Put Scaling Policy",
					"value": "Put Scaling Policy",
					"action": "Put Scaling Policy",
					"description": "<p>Creates or updates a scaling policy for a fleet. Scaling policies are used to automatically scale a fleet's hosting capacity to meet player demand. An active scaling policy instructs Amazon GameLift to track a fleet metric and automatically change the fleet's capacity when a certain threshold is reached. There are two types of scaling policies: target-based and rule-based. Use a target-based policy to quickly and efficiently manage fleet scaling; this option is the most commonly used. Use rule-based policies when you need to exert fine-grained control over auto-scaling. </p> <p>Fleets can have multiple scaling policies of each type in force at the same time; you can have one target-based policy, one or multiple rule-based scaling policies, or both. We recommend caution, however, because multiple auto-scaling policies can have unintended consequences.</p> <p>Learn more about how to work with auto-scaling in <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-autoscaling.html\">Set Up Fleet Automatic Scaling</a>.</p> <p> <b>Target-based policy</b> </p> <p>A target-based policy tracks a single metric: PercentAvailableGameSessions. This metric tells us how much of a fleet's hosting capacity is ready to host game sessions but is not currently in use. This is the fleet's buffer; it measures the additional player demand that the fleet could handle at current capacity. With a target-based policy, you set your ideal buffer size and leave it to Amazon GameLift to take whatever action is needed to maintain that target. </p> <p>For example, you might choose to maintain a 10% buffer for a fleet that has the capacity to host 100 simultaneous game sessions. This policy tells Amazon GameLift to take action whenever the fleet's available capacity falls below or rises above 10 game sessions. Amazon GameLift will start new instances or stop unused instances in order to return to the 10% buffer. </p> <p>To create or update a target-based policy, specify a fleet ID and name, and set the policy type to \"TargetBased\". Specify the metric to track (PercentAvailableGameSessions) and reference a <code>TargetConfiguration</code> object with your desired buffer value. Exclude all other parameters. On a successful request, the policy name is returned. The scaling policy is automatically in force as soon as it's successfully created. If the fleet's auto-scaling actions are temporarily suspended, the new policy will be in force once the fleet actions are restarted.</p> <p> <b>Rule-based policy</b> </p> <p>A rule-based policy tracks specified fleet metric, sets a threshold value, and specifies the type of action to initiate when triggered. With a rule-based policy, you can select from several available fleet metrics. Each policy specifies whether to scale up or scale down (and by how much), so you need one policy for each type of action. </p> <p>For example, a policy may make the following statement: \"If the percentage of idle instances is greater than 20% for more than 15 minutes, then reduce the fleet capacity by 10%.\"</p> <p>A policy's rule statement has the following structure:</p> <p>If <code>[MetricName]</code> is <code>[ComparisonOperator]</code> <code>[Threshold]</code> for <code>[EvaluationPeriods]</code> minutes, then <code>[ScalingAdjustmentType]</code> to/by <code>[ScalingAdjustment]</code>.</p> <p>To implement the example, the rule statement would look like this:</p> <p>If <code>[PercentIdleInstances]</code> is <code>[GreaterThanThreshold]</code> <code>[20]</code> for <code>[15]</code> minutes, then <code>[PercentChangeInCapacity]</code> to/by <code>[10]</code>.</p> <p>To create or update a scaling policy, specify a unique combination of name and fleet ID, and set the policy type to \"RuleBased\". Specify the parameter values for a policy rule statement. On a successful request, the policy name is returned. Scaling policies are automatically in force as soon as they're successfully created. If the fleet's auto-scaling actions are temporarily suspended, the new policy will be in force once the fleet actions are restarted.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.PutScalingPolicy"
						}
					}
				},
				{
					"name": "Register Compute",
					"value": "Register Compute",
					"action": "Register Compute",
					"description": "<p>Registers your compute resources in a fleet you previously created. After you register a compute to your fleet, you can monitor and manage your compute using Amazon GameLift. The operation returns the compute resource containing SDK endpoint you can use to connect your game server to Amazon GameLift.</p> <p> <b>Learn more</b> </p> <ul> <li> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-creating-anywhere.html\">Create an Anywhere fleet</a> </p> </li> <li> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/integration-testing.html\">Test your integration</a> </p> </li> </ul>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.RegisterCompute"
						}
					}
				},
				{
					"name": "Register Game Server",
					"value": "Register Game Server",
					"action": "Register Game Server",
					"description": "<p> <b>This operation is used with the Amazon GameLift FleetIQ solution and game server groups.</b> </p> <p>Creates a new game server resource and notifies Amazon GameLift FleetIQ that the game server is ready to host gameplay and players. This operation is called by a game server process that is running on an instance in a game server group. Registering game servers enables Amazon GameLift FleetIQ to track available game servers and enables game clients and services to claim a game server for a new game session. </p> <p>To register a game server, identify the game server group and instance where the game server is running, and provide a unique identifier for the game server. You can also include connection and game server data.</p> <p>Once a game server is successfully registered, it is put in status <code>AVAILABLE</code>. A request to register a game server may fail if the instance it is running on is in the process of shutting down as part of instance balancing or scale-down activity. </p> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/fleetiqguide/gsg-intro.html\">Amazon GameLift FleetIQ Guide</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.RegisterGameServer"
						}
					}
				},
				{
					"name": "Request Upload Credentials",
					"value": "Request Upload Credentials",
					"action": "Request Upload Credentials",
					"description": "<p>Retrieves a fresh set of credentials for use when uploading a new set of game build files to Amazon GameLift's Amazon S3. This is done as part of the build creation process; see <a href=\"https://docs.aws.amazon.com/gamelift/latest/apireference/API_CreateBuild.html\">GameSession</a>.</p> <p>To request new credentials, specify the build ID as returned with an initial <code>CreateBuild</code> request. If successful, a new set of credentials are returned, along with the S3 storage location associated with the build ID.</p> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-build-cli-uploading.html#gamelift-build-cli-uploading-create-build\"> Create a Build with Files in S3</a> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets\">All APIs by task</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.RequestUploadCredentials"
						}
					}
				},
				{
					"name": "Resolve Alias",
					"value": "Resolve Alias",
					"action": "Resolve Alias",
					"description": "<p>Retrieves the fleet ID that an alias is currently pointing to.</p> <p> <b>Related actions</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets\">All APIs by task</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.ResolveAlias"
						}
					}
				},
				{
					"name": "Resume Game Server Group",
					"value": "Resume Game Server Group",
					"action": "Resume Game Server Group",
					"description": "<p> <b>This operation is used with the Amazon GameLift FleetIQ solution and game server groups.</b> </p> <p>Reinstates activity on a game server group after it has been suspended. A game server group might be suspended by the <a href=\"gamelift/latest/apireference/API_SuspendGameServerGroup.html\">SuspendGameServerGroup</a> operation, or it might be suspended involuntarily due to a configuration problem. In the second case, you can manually resume activity on the group once the configuration problem has been resolved. Refer to the game server group status and status reason for more information on why group activity is suspended.</p> <p>To resume activity, specify a game server group ARN and the type of activity to be resumed. If successful, a <code>GameServerGroup</code> object is returned showing that the resumed activity is no longer listed in <code>SuspendedActions</code>. </p> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/fleetiqguide/gsg-intro.html\">Amazon GameLift FleetIQ Guide</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.ResumeGameServerGroup"
						}
					}
				},
				{
					"name": "Search Game Sessions",
					"value": "Search Game Sessions",
					"action": "Search Game Sessions",
					"description": "<p>Retrieves all active game sessions that match a set of search criteria and sorts them into a specified order. </p> <p>This operation is not designed to be continually called to track game session status. This practice can cause you to exceed your API limit, which results in errors. Instead, you must configure configure an Amazon Simple Notification Service (SNS) topic to receive notifications from FlexMatch or queues. Continuously polling game session status with <code>DescribeGameSessions</code> should only be used for games in development with low game session usage. </p> <p>When searching for game sessions, you specify exactly where you want to search and provide a search filter expression, a sort expression, or both. A search request can search only one fleet, but it can search all of a fleet's locations. </p> <p>This operation can be used in the following ways: </p> <ul> <li> <p>To search all game sessions that are currently running on all locations in a fleet, provide a fleet or alias ID. This approach returns game sessions in the fleet's home Region and all remote locations that fit the search criteria.</p> </li> <li> <p>To search all game sessions that are currently running on a specific fleet location, provide a fleet or alias ID and a location name. For location, you can specify a fleet's home Region or any remote location.</p> </li> </ul> <p>Use the pagination parameters to retrieve results as a set of sequential pages. </p> <p>If successful, a <code>GameSession</code> object is returned for each game session that matches the request. Search finds game sessions that are in <code>ACTIVE</code> status only. To retrieve information on game sessions in other statuses, use <a href=\"https://docs.aws.amazon.com/gamelift/latest/apireference/API_DescribeGameSessions.html\">DescribeGameSessions</a> .</p> <p>You can search or sort by the following game session attributes:</p> <ul> <li> <p> <b>gameSessionId</b> -- A unique identifier for the game session. You can use either a <code>GameSessionId</code> or <code>GameSessionArn</code> value. </p> </li> <li> <p> <b>gameSessionName</b> -- Name assigned to a game session. Game session names do not need to be unique to a game session.</p> </li> <li> <p> <b>gameSessionProperties</b> -- Custom data defined in a game session's <code>GameProperty</code> parameter. <code>GameProperty</code> values are stored as key:value pairs; the filter expression must indicate the key and a string to search the data values for. For example, to search for game sessions with custom data containing the key:value pair \"gameMode:brawl\", specify the following: <code>gameSessionProperties.gameMode = \"brawl\"</code>. All custom data values are searched as strings.</p> </li> <li> <p> <b>maximumSessions</b> -- Maximum number of player sessions allowed for a game session.</p> </li> <li> <p> <b>creationTimeMillis</b> -- Value indicating when a game session was created. It is expressed in Unix time as milliseconds.</p> </li> <li> <p> <b>playerSessionCount</b> -- Number of players currently connected to a game session. This value changes rapidly as players join the session or drop out.</p> </li> <li> <p> <b>hasAvailablePlayerSessions</b> -- Boolean value indicating whether a game session has reached its maximum number of players. It is highly recommended that all search requests include this filter attribute to optimize search performance and return only sessions that players can join. </p> </li> </ul> <note> <p>Returned values for <code>playerSessionCount</code> and <code>hasAvailablePlayerSessions</code> change quickly as players join sessions and others drop out. Results should be considered a snapshot in time. Be sure to refresh search results often, and handle sessions that fill up before a player can join. </p> </note> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets\">All APIs by task</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.SearchGameSessions"
						}
					}
				},
				{
					"name": "Start Fleet Actions",
					"value": "Start Fleet Actions",
					"action": "Start Fleet Actions",
					"description": "<p>Resumes certain types of activity on fleet instances that were suspended with <a href=\"https://docs.aws.amazon.com/gamelift/latest/apireference/API_StopFleetActions.html\">StopFleetActions</a>. For multi-location fleets, fleet actions are managed separately for each location. Currently, this operation is used to restart a fleet's auto-scaling activity.</p> <p>This operation can be used in the following ways: </p> <ul> <li> <p>To restart actions on instances in the fleet's home Region, provide a fleet ID and the type of actions to resume. </p> </li> <li> <p>To restart actions on instances in one of the fleet's remote locations, provide a fleet ID, a location name, and the type of actions to resume. </p> </li> </ul> <p>If successful, Amazon GameLift once again initiates scaling events as triggered by the fleet's scaling policies. If actions on the fleet location were never stopped, this operation will have no effect.</p> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-intro.html\">Setting up Amazon GameLift fleets</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.StartFleetActions"
						}
					}
				},
				{
					"name": "Start Game Session Placement",
					"value": "Start Game Session Placement",
					"action": "Start Game Session Placement",
					"description": "<p>Places a request for a new game session in a queue. When processing a placement request, Amazon GameLift searches for available resources on the queue's destinations, scanning each until it finds resources or the placement request times out.</p> <p>A game session placement request can also request player sessions. When a new game session is successfully created, Amazon GameLift creates a player session for each player included in the request.</p> <p>When placing a game session, by default Amazon GameLift tries each fleet in the order they are listed in the queue configuration. Ideally, a queue's destinations are listed in preference order.</p> <p>Alternatively, when requesting a game session with players, you can also provide latency data for each player in relevant Regions. Latency data indicates the performance lag a player experiences when connected to a fleet in the Region. Amazon GameLift uses latency data to reorder the list of destinations to place the game session in a Region with minimal lag. If latency data is provided for multiple players, Amazon GameLift calculates each Region's average lag for all players and reorders to get the best game play across all players. </p> <p>To place a new game session request, specify the following:</p> <ul> <li> <p>The queue name and a set of game session properties and settings</p> </li> <li> <p>A unique ID (such as a UUID) for the placement. You use this ID to track the status of the placement request</p> </li> <li> <p>(Optional) A set of player data and a unique player ID for each player that you are joining to the new game session (player data is optional, but if you include it, you must also provide a unique ID for each player)</p> </li> <li> <p>Latency data for all players (if you want to optimize game play for the players)</p> </li> </ul> <p>If successful, a new game session placement is created.</p> <p>To track the status of a placement request, call <a href=\"https://docs.aws.amazon.com/gamelift/latest/apireference/API_DescribeGameSessionPlacement.html\">DescribeGameSessionPlacement</a> and check the request's status. If the status is <code>FULFILLED</code>, a new game session has been created and a game session ARN and Region are referenced. If the placement request times out, you can resubmit the request or retry it with a different queue. </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.StartGameSessionPlacement"
						}
					}
				},
				{
					"name": "Start Match Backfill",
					"value": "Start Match Backfill",
					"action": "Start Match Backfill",
					"description": "<p>Finds new players to fill open slots in currently running game sessions. The backfill match process is essentially identical to the process of forming new matches. Backfill requests use the same matchmaker that was used to make the original match, and they provide matchmaking data for all players currently in the game session. FlexMatch uses this information to select new players so that backfilled match continues to meet the original match requirements. </p> <p>When using FlexMatch with Amazon GameLift managed hosting, you can request a backfill match from a client service by calling this operation with a <code>GameSessions</code> ID. You also have the option of making backfill requests directly from your game server. In response to a request, FlexMatch creates player sessions for the new players, updates the <code>GameSession</code> resource, and sends updated matchmaking data to the game server. You can request a backfill match at any point after a game session is started. Each game session can have only one active backfill request at a time; a subsequent request automatically replaces the earlier request.</p> <p>When using FlexMatch as a standalone component, request a backfill match by calling this operation without a game session identifier. As with newly formed matches, matchmaking results are returned in a matchmaking event so that your game can update the game session that is being backfilled.</p> <p>To request a backfill match, specify a unique ticket ID, the original matchmaking configuration, and matchmaking data for all current players in the game session being backfilled. Optionally, specify the <code>GameSession</code> ARN. If successful, a match backfill ticket is created and returned with status set to QUEUED. Track the status of backfill tickets using the same method for tracking tickets for new matches.</p> <p>Only game sessions created by FlexMatch are supported for match backfill.</p> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-backfill.html\"> Backfill existing games with FlexMatch</a> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-events.html\"> Matchmaking events</a> (reference)</p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/gamelift-match.html\"> How Amazon GameLift FlexMatch works</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.StartMatchBackfill"
						}
					}
				},
				{
					"name": "Start Matchmaking",
					"value": "Start Matchmaking",
					"action": "Start Matchmaking",
					"description": "<p>Uses FlexMatch to create a game match for a group of players based on custom matchmaking rules. With games that use Amazon GameLift managed hosting, this operation also triggers Amazon GameLift to find hosting resources and start a new game session for the new match. Each matchmaking request includes information on one or more players and specifies the FlexMatch matchmaker to use. When a request is for multiple players, FlexMatch attempts to build a match that includes all players in the request, placing them in the same team and finding additional players as needed to fill the match. </p> <p>To start matchmaking, provide a unique ticket ID, specify a matchmaking configuration, and include the players to be matched. You must also include any player attributes that are required by the matchmaking configuration's rule set. If successful, a matchmaking ticket is returned with status set to <code>QUEUED</code>. </p> <p>Track matchmaking events to respond as needed and acquire game session connection information for successfully completed matches. Ticket status updates are tracked using event notification through Amazon Simple Notification Service, which is defined in the matchmaking configuration.</p> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-client.html\"> Add FlexMatch to a game client</a> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-notification.html\"> Set Up FlexMatch event notification</a> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/gamelift-match.html\"> How Amazon GameLift FlexMatch works</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.StartMatchmaking"
						}
					}
				},
				{
					"name": "Stop Fleet Actions",
					"value": "Stop Fleet Actions",
					"action": "Stop Fleet Actions",
					"description": "<p>Suspends certain types of activity in a fleet location. Currently, this operation is used to stop auto-scaling activity. For multi-location fleets, fleet actions are managed separately for each location. </p> <p>Stopping fleet actions has several potential purposes. It allows you to temporarily stop auto-scaling activity but retain your scaling policies for use in the future. For multi-location fleets, you can set up fleet-wide auto-scaling, and then opt out of it for certain locations. </p> <p>This operation can be used in the following ways: </p> <ul> <li> <p>To stop actions on instances in the fleet's home Region, provide a fleet ID and the type of actions to suspend. </p> </li> <li> <p>To stop actions on instances in one of the fleet's remote locations, provide a fleet ID, a location name, and the type of actions to suspend. </p> </li> </ul> <p>If successful, Amazon GameLift no longer initiates scaling events except in response to manual changes using <a href=\"https://docs.aws.amazon.com/gamelift/latest/apireference/API_UpdateFleetCapacity.html\">UpdateFleetCapacity</a>.</p> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-intro.html\">Setting up Amazon GameLift Fleets</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.StopFleetActions"
						}
					}
				},
				{
					"name": "Stop Game Session Placement",
					"value": "Stop Game Session Placement",
					"action": "Stop Game Session Placement",
					"description": "Cancels a game session placement that is in <code>PENDING</code> status. To stop a placement, provide the placement ID values. If successful, the placement is moved to <code>CANCELLED</code> status.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.StopGameSessionPlacement"
						}
					}
				},
				{
					"name": "Stop Matchmaking",
					"value": "Stop Matchmaking",
					"action": "Stop Matchmaking",
					"description": "<p>Cancels a matchmaking ticket or match backfill ticket that is currently being processed. To stop the matchmaking operation, specify the ticket ID. If successful, work on the ticket is stopped, and the ticket status is changed to <code>CANCELLED</code>.</p> <p>This call is also used to turn off automatic backfill for an individual game session. This is for game sessions that are created with a matchmaking configuration that has automatic backfill enabled. The ticket ID is included in the <code>MatchmakerData</code> of an updated game session object, which is provided to the game server.</p> <note> <p>If the operation is successful, the service sends back an empty JSON struct with the HTTP 200 response (not an empty HTTP body).</p> </note> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-client.html\"> Add FlexMatch to a game client</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.StopMatchmaking"
						}
					}
				},
				{
					"name": "Suspend Game Server Group",
					"value": "Suspend Game Server Group",
					"action": "Suspend Game Server Group",
					"description": "<p> <b>This operation is used with the Amazon GameLift FleetIQ solution and game server groups.</b> </p> <p>Temporarily stops activity on a game server group without terminating instances or the game server group. You can restart activity by calling <a href=\"gamelift/latest/apireference/API_ResumeGameServerGroup.html\">ResumeGameServerGroup</a>. You can suspend the following activity:</p> <ul> <li> <p> <b>Instance type replacement</b> - This activity evaluates the current game hosting viability of all Spot instance types that are defined for the game server group. It updates the Auto Scaling group to remove nonviable Spot Instance types, which have a higher chance of game server interruptions. It then balances capacity across the remaining viable Spot Instance types. When this activity is suspended, the Auto Scaling group continues with its current balance, regardless of viability. Instance protection, utilization metrics, and capacity scaling activities continue to be active. </p> </li> </ul> <p>To suspend activity, specify a game server group ARN and the type of activity to be suspended. If successful, a <code>GameServerGroup</code> object is returned showing that the activity is listed in <code>SuspendedActions</code>.</p> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/fleetiqguide/gsg-intro.html\">Amazon GameLift FleetIQ Guide</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.SuspendGameServerGroup"
						}
					}
				},
				{
					"name": "Tag Resource",
					"value": "Tag Resource",
					"action": "Tag Resource",
					"description": "<p>Assigns a tag to an Amazon GameLift resource. You can use tags to organize resources, create IAM permissions policies to manage access to groups of resources, customize Amazon Web Services cost breakdowns, and more. This operation handles the permissions necessary to manage tags for Amazon GameLift resources that support tagging.</p> <p>To add a tag to a resource, specify the unique ARN value for the resource and provide a tag list containing one or more tags. The operation succeeds even if the list includes tags that are already assigned to the resource. </p> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html\">Tagging Amazon Web Services Resources</a> in the <i>Amazon Web Services General Reference</i> </p> <p> <a href=\"http://aws.amazon.com/answers/account-management/aws-tagging-strategies/\"> Amazon Web Services Tagging Strategies</a> </p> <p> <b>Related actions</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets\">All APIs by task</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.TagResource"
						}
					}
				},
				{
					"name": "Untag Resource",
					"value": "Untag Resource",
					"action": "Untag Resource",
					"description": "<p>Removes a tag assigned to a Amazon GameLift resource. You can use resource tags to organize Amazon Web Services resources for a range of purposes. This operation handles the permissions necessary to manage tags for Amazon GameLift resources that support tagging.</p> <p>To remove a tag from a resource, specify the unique ARN value for the resource and provide a string list containing one or more tags to remove. This operation succeeds even if the list includes tags that aren't assigned to the resource.</p> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html\">Tagging Amazon Web Services Resources</a> in the <i>Amazon Web Services General Reference</i> </p> <p> <a href=\"http://aws.amazon.com/answers/account-management/aws-tagging-strategies/\"> Amazon Web Services Tagging Strategies</a> </p> <p> <b>Related actions</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets\">All APIs by task</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.UntagResource"
						}
					}
				},
				{
					"name": "Update Alias",
					"value": "Update Alias",
					"action": "Update Alias",
					"description": "<p>Updates properties for an alias. To update properties, specify the alias ID to be updated and provide the information to be changed. To reassign an alias to another fleet, provide an updated routing strategy. If successful, the updated alias record is returned.</p> <p> <b>Related actions</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets\">All APIs by task</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.UpdateAlias"
						}
					}
				},
				{
					"name": "Update Build",
					"value": "Update Build",
					"action": "Update Build",
					"description": "<p>Updates metadata in a build resource, including the build name and version. To update the metadata, specify the build ID to update and provide the new values. If successful, a build object containing the updated metadata is returned.</p> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-build-intro.html\"> Upload a Custom Server Build</a> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets\">All APIs by task</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.UpdateBuild"
						}
					}
				},
				{
					"name": "Update Fleet Attributes",
					"value": "Update Fleet Attributes",
					"action": "Update Fleet Attributes",
					"description": "<p>Updates a fleet's mutable attributes, including game session protection and resource creation limits.</p> <p>To update fleet attributes, specify the fleet ID and the property values that you want to change. </p> <p>If successful, an updated <code>FleetAttributes</code> object is returned.</p> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-intro.html\">Setting up Amazon GameLift fleets</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.UpdateFleetAttributes"
						}
					}
				},
				{
					"name": "Update Fleet Capacity",
					"value": "Update Fleet Capacity",
					"action": "Update Fleet Capacity",
					"description": "<p>Updates capacity settings for a fleet. For fleets with multiple locations, use this operation to manage capacity settings in each location individually. Fleet capacity determines the number of game sessions and players that can be hosted based on the fleet configuration. Use this operation to set the following fleet capacity properties: </p> <ul> <li> <p>Minimum/maximum size: Set hard limits on fleet capacity. Amazon GameLift cannot set the fleet's capacity to a value outside of this range, whether the capacity is changed manually or through automatic scaling. </p> </li> <li> <p>Desired capacity: Manually set the number of Amazon EC2 instances to be maintained in a fleet location. Before changing a fleet's desired capacity, you may want to call <a href=\"https://docs.aws.amazon.com/gamelift/latest/apireference/API_DescribeEC2InstanceLimits.html\">DescribeEC2InstanceLimits</a> to get the maximum capacity of the fleet's Amazon EC2 instance type. Alternatively, consider using automatic scaling to adjust capacity based on player demand.</p> </li> </ul> <p>This operation can be used in the following ways: </p> <ul> <li> <p>To update capacity for a fleet's home Region, or if the fleet has no remote locations, omit the <code>Location</code> parameter. The fleet must be in <code>ACTIVE</code> status. </p> </li> <li> <p>To update capacity for a fleet's remote location, include the <code>Location</code> parameter set to the location to be updated. The location must be in <code>ACTIVE</code> status.</p> </li> </ul> <p>If successful, capacity settings are updated immediately. In response a change in desired capacity, Amazon GameLift initiates steps to start new instances or terminate existing instances in the requested fleet location. This continues until the location's active instance count matches the new desired instance count. You can track a fleet's current capacity by calling <a href=\"https://docs.aws.amazon.com/gamelift/latest/apireference/API_DescribeFleetCapacity.html\">DescribeFleetCapacity</a> or <a href=\"https://docs.aws.amazon.com/gamelift/latest/apireference/API_DescribeFleetLocationCapacity.html\">DescribeFleetLocationCapacity</a>. If the requested desired instance count is higher than the instance type's limit, the <code>LimitExceeded</code> exception occurs.</p> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-manage-capacity.html\">Scaling fleet capacity</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.UpdateFleetCapacity"
						}
					}
				},
				{
					"name": "Update Fleet Port Settings",
					"value": "Update Fleet Port Settings",
					"action": "Update Fleet Port Settings",
					"description": "<p>Updates permissions that allow inbound traffic to connect to game sessions that are being hosted on instances in the fleet. </p> <p>To update settings, specify the fleet ID to be updated and specify the changes to be made. List the permissions you want to add in <code>InboundPermissionAuthorizations</code>, and permissions you want to remove in <code>InboundPermissionRevocations</code>. Permissions to be removed must match existing fleet permissions. </p> <p>If successful, the fleet ID for the updated fleet is returned. For fleets with remote locations, port setting updates can take time to propagate across all locations. You can check the status of updates in each location by calling <code>DescribeFleetPortSettings</code> with a location name.</p> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-intro.html\">Setting up Amazon GameLift fleets</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.UpdateFleetPortSettings"
						}
					}
				},
				{
					"name": "Update Game Server",
					"value": "Update Game Server",
					"action": "Update Game Server",
					"description": "<p> <b>This operation is used with the Amazon GameLift FleetIQ solution and game server groups.</b> </p> <p>Updates information about a registered game server to help Amazon GameLift FleetIQ to track game server availability. This operation is called by a game server process that is running on an instance in a game server group. </p> <p>Use this operation to update the following types of game server information. You can make all three types of updates in the same request:</p> <ul> <li> <p>To update the game server's utilization status, identify the game server and game server group and specify the current utilization status. Use this status to identify when game servers are currently hosting games and when they are available to be claimed.</p> </li> <li> <p>To report health status, identify the game server and game server group and set health check to <code>HEALTHY</code>. If a game server does not report health status for a certain length of time, the game server is no longer considered healthy. As a result, it will be eventually deregistered from the game server group to avoid affecting utilization metrics. The best practice is to report health every 60 seconds.</p> </li> <li> <p>To change game server metadata, provide updated game server data.</p> </li> </ul> <p>Once a game server is successfully updated, the relevant statuses and timestamps are updated.</p> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/fleetiqguide/gsg-intro.html\">Amazon GameLift FleetIQ Guide</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.UpdateGameServer"
						}
					}
				},
				{
					"name": "Update Game Server Group",
					"value": "Update Game Server Group",
					"action": "Update Game Server Group",
					"description": "<p> <b>This operation is used with the Amazon GameLift FleetIQ solution and game server groups.</b> </p> <p>Updates Amazon GameLift FleetIQ-specific properties for a game server group. Many Auto Scaling group properties are updated on the Auto Scaling group directly, including the launch template, Auto Scaling policies, and maximum/minimum/desired instance counts.</p> <p>To update the game server group, specify the game server group ID and provide the updated values. Before applying the updates, the new values are validated to ensure that Amazon GameLift FleetIQ can continue to perform instance balancing activity. If successful, a <code>GameServerGroup</code> object is returned.</p> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/fleetiqguide/gsg-intro.html\">Amazon GameLift FleetIQ Guide</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.UpdateGameServerGroup"
						}
					}
				},
				{
					"name": "Update Game Session",
					"value": "Update Game Session",
					"action": "Update Game Session",
					"description": "<p>Updates the mutable properties of a game session. </p> <p>To update a game session, specify the game session ID and the values you want to change. </p> <p>If successful, the updated <code>GameSession</code> object is returned. </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets\">All APIs by task</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.UpdateGameSession"
						}
					}
				},
				{
					"name": "Update Game Session Queue",
					"value": "Update Game Session Queue",
					"action": "Update Game Session Queue",
					"description": "<p>Updates the configuration of a game session queue, which determines how the queue processes new game session requests. To update settings, specify the queue name to be updated and provide the new settings. When updating destinations, provide a complete list of destinations. </p> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/queues-intro.html\"> Using Multi-Region Queues</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.UpdateGameSessionQueue"
						}
					}
				},
				{
					"name": "Update Matchmaking Configuration",
					"value": "Update Matchmaking Configuration",
					"action": "Update Matchmaking Configuration",
					"description": "<p>Updates settings for a FlexMatch matchmaking configuration. These changes affect all matches and game sessions that are created after the update. To update settings, specify the configuration name to be updated and provide the new settings. </p> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-configuration.html\"> Design a FlexMatch matchmaker</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.UpdateMatchmakingConfiguration"
						}
					}
				},
				{
					"name": "Update Runtime Configuration",
					"value": "Update Runtime Configuration",
					"action": "Update Runtime Configuration",
					"description": "<p>Updates the current runtime configuration for the specified fleet, which tells Amazon GameLift how to launch server processes on all instances in the fleet. You can update a fleet's runtime configuration at any time after the fleet is created; it does not need to be in <code>ACTIVE</code> status.</p> <p>To update runtime configuration, specify the fleet ID and provide a <code>RuntimeConfiguration</code> with an updated set of server process configurations.</p> <p>If successful, the fleet's runtime configuration settings are updated. Each instance in the fleet regularly checks for and retrieves updated runtime configurations. Instances immediately begin complying with the new configuration by launching new server processes or not replacing existing processes when they shut down. Updating a fleet's runtime configuration never affects existing server processes.</p> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-intro.html\">Setting up Amazon GameLift fleets</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.UpdateRuntimeConfiguration"
						}
					}
				},
				{
					"name": "Update Script",
					"value": "Update Script",
					"action": "Update Script",
					"description": "<p>Updates Realtime script metadata and content.</p> <p>To update script metadata, specify the script ID and provide updated name and/or version values. </p> <p>To update script content, provide an updated zip file by pointing to either a local file or an Amazon S3 bucket location. You can use either method regardless of how the original script was uploaded. Use the <i>Version</i> parameter to track updates to the script.</p> <p>If the call is successful, the updated metadata is stored in the script record and a revised script is uploaded to the Amazon GameLift service. Once the script is updated and acquired by a fleet instance, the new version is used for all new game sessions. </p> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/realtime-intro.html\">Amazon GameLift Realtime Servers</a> </p> <p> <b>Related actions</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets\">All APIs by task</a> </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.UpdateScript"
						}
					}
				},
				{
					"name": "Validate Matchmaking Rule Set",
					"value": "Validate Matchmaking Rule Set",
					"action": "Validate Matchmaking Rule Set",
					"description": "<p>Validates the syntax of a matchmaking rule or rule set. This operation checks that the rule set is using syntactically correct JSON and that it conforms to allowed property expressions. To validate syntax, provide a rule set JSON string.</p> <p> <b>Learn more</b> </p> <ul> <li> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-rulesets.html\">Build a rule set</a> </p> </li> </ul>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=GameLift.ValidateMatchmakingRuleSet"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.AcceptMatch",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Accept Match"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.AcceptMatch",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Accept Match",
					"value": "GameLift.AcceptMatch"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Accept Match"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Ticket ID",
			"name": "TicketId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for a matchmaking ticket. The ticket must be in status <code>REQUIRES_ACCEPTANCE</code>; otherwise this request will fail.",
			"routing": {
				"send": {
					"property": "TicketId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Accept Match"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Player Ids",
			"name": "PlayerIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A unique identifier for a player delivering the response. This parameter can include one or multiple player IDs.",
			"routing": {
				"send": {
					"property": "PlayerIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Accept Match"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Acceptance Type",
			"name": "AcceptanceType",
			"type": "options",
			"default": "ACCEPT",
			"description": "Player response to the proposed match.",
			"options": [
				{
					"name": "ACCEPT",
					"value": "ACCEPT"
				},
				{
					"name": "REJECT",
					"value": "REJECT"
				}
			],
			"routing": {
				"send": {
					"property": "AcceptanceType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Accept Match"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Accept Match"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.ClaimGameServer",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Claim Game Server"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.ClaimGameServer",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Claim Game Server",
					"value": "GameLift.ClaimGameServer"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Claim Game Server"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Game Server Group Name",
			"name": "GameServerGroupName",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the game server group where the game server is running. If you are not specifying a game server to claim, this value identifies where you want Amazon GameLift FleetIQ to look for an available game server to claim. ",
			"routing": {
				"send": {
					"property": "GameServerGroupName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Claim Game Server"
					]
				}
			}
		},
		{
			"displayName": "Game Server ID",
			"name": "GameServerId",
			"type": "string",
			"default": "",
			"description": "A custom string that uniquely identifies the game server to claim. If this parameter is left empty, Amazon GameLift FleetIQ searches for an available game server in the specified game server group.",
			"routing": {
				"send": {
					"property": "GameServerId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Claim Game Server"
					]
				}
			}
		},
		{
			"displayName": "Game Server Data",
			"name": "GameServerData",
			"type": "string",
			"default": "",
			"description": "A set of custom game server properties, formatted as a single string value. This data is passed to a game client or service when it requests information on game servers. ",
			"routing": {
				"send": {
					"property": "GameServerData",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Claim Game Server"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Claim Game Server"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.CreateAlias",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Alias"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.CreateAlias",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Create Alias",
					"value": "GameLift.CreateAlias"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Alias"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "A descriptive label that is associated with an alias. Alias names do not need to be unique.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Alias"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "A human-readable description of the alias.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Alias"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Routing Strategy",
			"name": "RoutingStrategy",
			"type": "json",
			"default": "{\n  \"FleetId\": {},\n  \"Message\": {}\n}",
			"description": "The routing configuration, including routing type and fleet target, for the alias. ",
			"routing": {
				"send": {
					"property": "RoutingStrategy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Alias"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "A list of labels to assign to the new alias resource. Tags are developer-defined key-value pairs. Tagging Amazon Web Services resources are useful for resource management, access management and cost allocation. For more information, see <a href=\"https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html\"> Tagging Amazon Web Services Resources</a> in the <i>Amazon Web Services General Reference</i>.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Alias"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Alias"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.CreateBuild",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Build"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.CreateBuild",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Create Build",
					"value": "GameLift.CreateBuild"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Build"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "A descriptive label associated with a build. Build names don't need to be unique. You can change this value later. ",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Build"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"type": "string",
			"default": "",
			"description": "Version information associated with a build or script. Version strings don't need to be unique. You can change this value later. ",
			"routing": {
				"send": {
					"property": "Version",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Build"
					]
				}
			}
		},
		{
			"displayName": "Storage Location",
			"name": "StorageLocation",
			"type": "json",
			"default": "{\n  \"Key\": {},\n  \"RoleArn\": {},\n  \"ObjectVersion\": {}\n}",
			"description": "<p>Information indicating where your game build files are stored. Use this parameter only when creating a build with files stored in an Amazon S3 bucket that you own. The storage location must specify an Amazon S3 bucket name and key. The location must also specify a role ARN that you set up to allow Amazon GameLift to access your Amazon S3 bucket. The S3 bucket and your new build must be in the same Region.</p> <p>If a <code>StorageLocation</code> is specified, the size of your file can be found in your Amazon S3 bucket. Amazon GameLift will report a <code>SizeOnDisk</code> of 0. </p>",
			"routing": {
				"send": {
					"property": "StorageLocation",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Build"
					]
				}
			}
		},
		{
			"displayName": "Operating System",
			"name": "OperatingSystem",
			"type": "options",
			"default": "WINDOWS_2012",
			"description": "The operating system that you built the game server binaries to run on. This value determines the type of fleet resources that you can use for this build. If your game build contains multiple executables, they all must run on the same operating system. If an operating system isn't specified when creating a build, Amazon GameLift uses the default value (WINDOWS_2012). This value can't be changed later.",
			"options": [
				{
					"name": "WINDOWS 2012",
					"value": "WINDOWS_2012"
				},
				{
					"name": "AMAZON LINUX",
					"value": "AMAZON_LINUX"
				},
				{
					"name": "AMAZON LINUX 2",
					"value": "AMAZON_LINUX_2"
				},
				{
					"name": "WINDOWS 2016",
					"value": "WINDOWS_2016"
				}
			],
			"routing": {
				"send": {
					"property": "OperatingSystem",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Build"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "A list of labels to assign to the new build resource. Tags are developer defined key-value pairs. Tagging Amazon Web Services resources are useful for resource management, access management and cost allocation. For more information, see <a href=\"https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html\"> Tagging Amazon Web Services Resources</a> in the <i>Amazon Web Services General Reference</i>. Once the resource is created, you can use <a href=\"https://docs.aws.amazon.com/gamelift/latest/apireference/API_TagResource.html\">TagResource</a>, <a href=\"https://docs.aws.amazon.com/gamelift/latest/apireference/API_UntagResource.html\">UntagResource</a>, and <a href=\"https://docs.aws.amazon.com/gamelift/latest/apireference/API_ListTagsForResource.html\">ListTagsForResource</a> to add, remove, and view tags. The maximum tag limit may be lower than stated. See the Amazon Web Services General Reference for actual tagging limits.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Build"
					]
				}
			}
		},
		{
			"displayName": "Server SDK Version",
			"name": "ServerSdkVersion",
			"type": "string",
			"default": "",
			"description": "A server SDK version you used when integrating your game server build with Amazon GameLift. For more information see <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/integration-custom-intro.html\">Integrate games with custom game servers</a>. By default Amazon GameLift sets this value to <code>4.0.2</code>.",
			"routing": {
				"send": {
					"property": "ServerSdkVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Build"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Build"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.CreateFleet",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Fleet"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.CreateFleet",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Create Fleet",
					"value": "GameLift.CreateFleet"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Fleet"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "A descriptive label that is associated with a fleet. Fleet names do not need to be unique.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Fleet"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "A description for the fleet.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Fleet"
					]
				}
			}
		},
		{
			"displayName": "Build ID",
			"name": "BuildId",
			"type": "string",
			"default": "",
			"description": "The unique identifier for a custom game server build to be deployed on fleet instances. You can use either the build ID or ARN. The build must be uploaded to Amazon GameLift and in <code>READY</code> status. This fleet property cannot be changed later.",
			"routing": {
				"send": {
					"property": "BuildId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Fleet"
					]
				}
			}
		},
		{
			"displayName": "Script ID",
			"name": "ScriptId",
			"type": "string",
			"default": "",
			"description": "The unique identifier for a Realtime configuration script to be deployed on fleet instances. You can use either the script ID or ARN. Scripts must be uploaded to Amazon GameLift prior to creating the fleet. This fleet property cannot be changed later.",
			"routing": {
				"send": {
					"property": "ScriptId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Fleet"
					]
				}
			}
		},
		{
			"displayName": "Server Launch Path",
			"name": "ServerLaunchPath",
			"type": "string",
			"default": "",
			"description": " <b>This parameter is no longer used.</b> Specify a server launch path using the <code>RuntimeConfiguration</code> parameter. Requests that use this parameter instead continue to be valid.",
			"routing": {
				"send": {
					"property": "ServerLaunchPath",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Fleet"
					]
				}
			}
		},
		{
			"displayName": "Server Launch Parameters",
			"name": "ServerLaunchParameters",
			"type": "string",
			"default": "",
			"description": " <b>This parameter is no longer used.</b> Specify server launch parameters using the <code>RuntimeConfiguration</code> parameter. Requests that use this parameter instead continue to be valid.",
			"routing": {
				"send": {
					"property": "ServerLaunchParameters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Fleet"
					]
				}
			}
		},
		{
			"displayName": "Log Paths",
			"name": "LogPaths",
			"type": "json",
			"default": "[\n  null\n]",
			"description": " <b>This parameter is no longer used.</b> To specify where Amazon GameLift should store log files once a server process shuts down, use the Amazon GameLift server API <code>ProcessReady()</code> and specify one or more directory paths in <code>logParameters</code>. For more information, see <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-initialize\">Initialize the server process</a> in the <i>Amazon GameLift Developer Guide</i>. ",
			"routing": {
				"send": {
					"property": "LogPaths",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Fleet"
					]
				}
			}
		},
		{
			"displayName": "EC 2 Instance Type",
			"name": "EC2InstanceType",
			"type": "options",
			"default": "t2.micro",
			"description": "The Amazon GameLift-supported Amazon EC2 instance type to use for all fleet instances. Instance type determines the computing resources that will be used to host your game servers, including CPU, memory, storage, and networking capacity. See <a href=\"http://aws.amazon.com/ec2/instance-types/\">Amazon Elastic Compute Cloud Instance Types</a> for detailed descriptions of Amazon EC2 instance types.",
			"options": [
				{
					"name": "T 2 Micro",
					"value": "t2.micro"
				},
				{
					"name": "T 2 Small",
					"value": "t2.small"
				},
				{
					"name": "T 2 Medium",
					"value": "t2.medium"
				},
				{
					"name": "T 2 Large",
					"value": "t2.large"
				},
				{
					"name": "C 3 Large",
					"value": "c3.large"
				},
				{
					"name": "C 3 Xlarge",
					"value": "c3.xlarge"
				},
				{
					"name": "C 3 2 Xlarge",
					"value": "c3.2xlarge"
				},
				{
					"name": "C 3 4 Xlarge",
					"value": "c3.4xlarge"
				},
				{
					"name": "C 3 8 Xlarge",
					"value": "c3.8xlarge"
				},
				{
					"name": "C 4 Large",
					"value": "c4.large"
				},
				{
					"name": "C 4 Xlarge",
					"value": "c4.xlarge"
				},
				{
					"name": "C 4 2 Xlarge",
					"value": "c4.2xlarge"
				},
				{
					"name": "C 4 4 Xlarge",
					"value": "c4.4xlarge"
				},
				{
					"name": "C 4 8 Xlarge",
					"value": "c4.8xlarge"
				},
				{
					"name": "C 5 Large",
					"value": "c5.large"
				},
				{
					"name": "C 5 Xlarge",
					"value": "c5.xlarge"
				},
				{
					"name": "C 5 2 Xlarge",
					"value": "c5.2xlarge"
				},
				{
					"name": "C 5 4 Xlarge",
					"value": "c5.4xlarge"
				},
				{
					"name": "C 5 9 Xlarge",
					"value": "c5.9xlarge"
				},
				{
					"name": "C 5 12 Xlarge",
					"value": "c5.12xlarge"
				},
				{
					"name": "C 5 18 Xlarge",
					"value": "c5.18xlarge"
				},
				{
					"name": "C 5 24 Xlarge",
					"value": "c5.24xlarge"
				},
				{
					"name": "C 5 A Large",
					"value": "c5a.large"
				},
				{
					"name": "C 5 A Xlarge",
					"value": "c5a.xlarge"
				},
				{
					"name": "C 5 A 2 Xlarge",
					"value": "c5a.2xlarge"
				},
				{
					"name": "C 5 A 4 Xlarge",
					"value": "c5a.4xlarge"
				},
				{
					"name": "C 5 A 8 Xlarge",
					"value": "c5a.8xlarge"
				},
				{
					"name": "C 5 A 12 Xlarge",
					"value": "c5a.12xlarge"
				},
				{
					"name": "C 5 A 16 Xlarge",
					"value": "c5a.16xlarge"
				},
				{
					"name": "C 5 A 24 Xlarge",
					"value": "c5a.24xlarge"
				},
				{
					"name": "R 3 Large",
					"value": "r3.large"
				},
				{
					"name": "R 3 Xlarge",
					"value": "r3.xlarge"
				},
				{
					"name": "R 3 2 Xlarge",
					"value": "r3.2xlarge"
				},
				{
					"name": "R 3 4 Xlarge",
					"value": "r3.4xlarge"
				},
				{
					"name": "R 3 8 Xlarge",
					"value": "r3.8xlarge"
				},
				{
					"name": "R 4 Large",
					"value": "r4.large"
				},
				{
					"name": "R 4 Xlarge",
					"value": "r4.xlarge"
				},
				{
					"name": "R 4 2 Xlarge",
					"value": "r4.2xlarge"
				},
				{
					"name": "R 4 4 Xlarge",
					"value": "r4.4xlarge"
				},
				{
					"name": "R 4 8 Xlarge",
					"value": "r4.8xlarge"
				},
				{
					"name": "R 4 16 Xlarge",
					"value": "r4.16xlarge"
				},
				{
					"name": "R 5 Large",
					"value": "r5.large"
				},
				{
					"name": "R 5 Xlarge",
					"value": "r5.xlarge"
				},
				{
					"name": "R 5 2 Xlarge",
					"value": "r5.2xlarge"
				},
				{
					"name": "R 5 4 Xlarge",
					"value": "r5.4xlarge"
				},
				{
					"name": "R 5 8 Xlarge",
					"value": "r5.8xlarge"
				},
				{
					"name": "R 5 12 Xlarge",
					"value": "r5.12xlarge"
				},
				{
					"name": "R 5 16 Xlarge",
					"value": "r5.16xlarge"
				},
				{
					"name": "R 5 24 Xlarge",
					"value": "r5.24xlarge"
				},
				{
					"name": "R 5 A Large",
					"value": "r5a.large"
				},
				{
					"name": "R 5 A Xlarge",
					"value": "r5a.xlarge"
				},
				{
					"name": "R 5 A 2 Xlarge",
					"value": "r5a.2xlarge"
				},
				{
					"name": "R 5 A 4 Xlarge",
					"value": "r5a.4xlarge"
				},
				{
					"name": "R 5 A 8 Xlarge",
					"value": "r5a.8xlarge"
				},
				{
					"name": "R 5 A 12 Xlarge",
					"value": "r5a.12xlarge"
				},
				{
					"name": "R 5 A 16 Xlarge",
					"value": "r5a.16xlarge"
				},
				{
					"name": "R 5 A 24 Xlarge",
					"value": "r5a.24xlarge"
				},
				{
					"name": "M 3 Medium",
					"value": "m3.medium"
				},
				{
					"name": "M 3 Large",
					"value": "m3.large"
				},
				{
					"name": "M 3 Xlarge",
					"value": "m3.xlarge"
				},
				{
					"name": "M 3 2 Xlarge",
					"value": "m3.2xlarge"
				},
				{
					"name": "M 4 Large",
					"value": "m4.large"
				},
				{
					"name": "M 4 Xlarge",
					"value": "m4.xlarge"
				},
				{
					"name": "M 4 2 Xlarge",
					"value": "m4.2xlarge"
				},
				{
					"name": "M 4 4 Xlarge",
					"value": "m4.4xlarge"
				},
				{
					"name": "M 4 10 Xlarge",
					"value": "m4.10xlarge"
				},
				{
					"name": "M 5 Large",
					"value": "m5.large"
				},
				{
					"name": "M 5 Xlarge",
					"value": "m5.xlarge"
				},
				{
					"name": "M 5 2 Xlarge",
					"value": "m5.2xlarge"
				},
				{
					"name": "M 5 4 Xlarge",
					"value": "m5.4xlarge"
				},
				{
					"name": "M 5 8 Xlarge",
					"value": "m5.8xlarge"
				},
				{
					"name": "M 5 12 Xlarge",
					"value": "m5.12xlarge"
				},
				{
					"name": "M 5 16 Xlarge",
					"value": "m5.16xlarge"
				},
				{
					"name": "M 5 24 Xlarge",
					"value": "m5.24xlarge"
				},
				{
					"name": "M 5 A Large",
					"value": "m5a.large"
				},
				{
					"name": "M 5 A Xlarge",
					"value": "m5a.xlarge"
				},
				{
					"name": "M 5 A 2 Xlarge",
					"value": "m5a.2xlarge"
				},
				{
					"name": "M 5 A 4 Xlarge",
					"value": "m5a.4xlarge"
				},
				{
					"name": "M 5 A 8 Xlarge",
					"value": "m5a.8xlarge"
				},
				{
					"name": "M 5 A 12 Xlarge",
					"value": "m5a.12xlarge"
				},
				{
					"name": "M 5 A 16 Xlarge",
					"value": "m5a.16xlarge"
				},
				{
					"name": "M 5 A 24 Xlarge",
					"value": "m5a.24xlarge"
				},
				{
					"name": "C 5 D Large",
					"value": "c5d.large"
				},
				{
					"name": "C 5 D Xlarge",
					"value": "c5d.xlarge"
				},
				{
					"name": "C 5 D 2 Xlarge",
					"value": "c5d.2xlarge"
				},
				{
					"name": "C 5 D 4 Xlarge",
					"value": "c5d.4xlarge"
				},
				{
					"name": "C 5 D 9 Xlarge",
					"value": "c5d.9xlarge"
				},
				{
					"name": "C 5 D 12 Xlarge",
					"value": "c5d.12xlarge"
				},
				{
					"name": "C 5 D 18 Xlarge",
					"value": "c5d.18xlarge"
				},
				{
					"name": "C 5 D 24 Xlarge",
					"value": "c5d.24xlarge"
				},
				{
					"name": "C 6 A Large",
					"value": "c6a.large"
				},
				{
					"name": "C 6 A Xlarge",
					"value": "c6a.xlarge"
				},
				{
					"name": "C 6 A 2 Xlarge",
					"value": "c6a.2xlarge"
				},
				{
					"name": "C 6 A 4 Xlarge",
					"value": "c6a.4xlarge"
				},
				{
					"name": "C 6 A 8 Xlarge",
					"value": "c6a.8xlarge"
				},
				{
					"name": "C 6 A 12 Xlarge",
					"value": "c6a.12xlarge"
				},
				{
					"name": "C 6 A 16 Xlarge",
					"value": "c6a.16xlarge"
				},
				{
					"name": "C 6 A 24 Xlarge",
					"value": "c6a.24xlarge"
				},
				{
					"name": "C 6 I Large",
					"value": "c6i.large"
				},
				{
					"name": "C 6 I Xlarge",
					"value": "c6i.xlarge"
				},
				{
					"name": "C 6 I 2 Xlarge",
					"value": "c6i.2xlarge"
				},
				{
					"name": "C 6 I 4 Xlarge",
					"value": "c6i.4xlarge"
				},
				{
					"name": "C 6 I 8 Xlarge",
					"value": "c6i.8xlarge"
				},
				{
					"name": "C 6 I 12 Xlarge",
					"value": "c6i.12xlarge"
				},
				{
					"name": "C 6 I 16 Xlarge",
					"value": "c6i.16xlarge"
				},
				{
					"name": "C 6 I 24 Xlarge",
					"value": "c6i.24xlarge"
				},
				{
					"name": "R 5 D Large",
					"value": "r5d.large"
				},
				{
					"name": "R 5 D Xlarge",
					"value": "r5d.xlarge"
				},
				{
					"name": "R 5 D 2 Xlarge",
					"value": "r5d.2xlarge"
				},
				{
					"name": "R 5 D 4 Xlarge",
					"value": "r5d.4xlarge"
				},
				{
					"name": "R 5 D 8 Xlarge",
					"value": "r5d.8xlarge"
				},
				{
					"name": "R 5 D 12 Xlarge",
					"value": "r5d.12xlarge"
				},
				{
					"name": "R 5 D 16 Xlarge",
					"value": "r5d.16xlarge"
				},
				{
					"name": "R 5 D 24 Xlarge",
					"value": "r5d.24xlarge"
				}
			],
			"routing": {
				"send": {
					"property": "EC2InstanceType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Fleet"
					]
				}
			}
		},
		{
			"displayName": "EC 2 Inbound Permissions",
			"name": "EC2InboundPermissions",
			"type": "json",
			"default": "[\n  {\n    \"ToPort\": {},\n    \"IpRange\": {},\n    \"Protocol\": {}\n  }\n]",
			"description": "The allowed IP address ranges and port settings that allow inbound traffic to access game sessions on this fleet. If the fleet is hosting a custom game build, this property must be set before players can connect to game sessions. For Realtime Servers fleets, Amazon GameLift automatically sets TCP and UDP ranges. ",
			"routing": {
				"send": {
					"property": "EC2InboundPermissions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Fleet"
					]
				}
			}
		},
		{
			"displayName": "New Game Session Protection Policy",
			"name": "NewGameSessionProtectionPolicy",
			"type": "options",
			"default": "NoProtection",
			"description": "<p>The status of termination protection for active game sessions on the fleet. By default, this property is set to <code>NoProtection</code>. You can also set game session protection for an individual game session by calling <a href=\"gamelift/latest/apireference/API_UpdateGameSession.html\">UpdateGameSession</a>.</p> <ul> <li> <p> <b>NoProtection</b> - Game sessions can be terminated during active gameplay as a result of a scale-down event. </p> </li> <li> <p> <b>FullProtection</b> - Game sessions in <code>ACTIVE</code> status cannot be terminated during a scale-down event.</p> </li> </ul>",
			"options": [
				{
					"name": "No Protection",
					"value": "NoProtection"
				},
				{
					"name": "Full Protection",
					"value": "FullProtection"
				}
			],
			"routing": {
				"send": {
					"property": "NewGameSessionProtectionPolicy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Fleet"
					]
				}
			}
		},
		{
			"displayName": "Runtime Configuration",
			"name": "RuntimeConfiguration",
			"type": "json",
			"default": "{\n  \"ServerProcesses\": [\n    {\n      \"LaunchPath\": {},\n      \"Parameters\": {},\n      \"ConcurrentExecutions\": {}\n    }\n  ],\n  \"MaxConcurrentGameSessionActivations\": {},\n  \"GameSessionActivationTimeoutSeconds\": {}\n}",
			"description": "<p>Instructions for how to launch and maintain server processes on instances in the fleet. The runtime configuration defines one or more server process configurations, each identifying a build executable or Realtime script file and the number of processes of that type to run concurrently. </p> <note> <p>The <code>RuntimeConfiguration</code> parameter is required unless the fleet is being configured using the older parameters <code>ServerLaunchPath</code> and <code>ServerLaunchParameters</code>, which are still supported for backward compatibility.</p> </note>",
			"routing": {
				"send": {
					"property": "RuntimeConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Fleet"
					]
				}
			}
		},
		{
			"displayName": "Resource Creation Limit Policy",
			"name": "ResourceCreationLimitPolicy",
			"type": "json",
			"default": "{\n  \"PolicyPeriodInMinutes\": {}\n}",
			"description": "A policy that limits the number of game sessions that an individual player can create on instances in this fleet within a specified span of time.",
			"routing": {
				"send": {
					"property": "ResourceCreationLimitPolicy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Fleet"
					]
				}
			}
		},
		{
			"displayName": "Metric Groups",
			"name": "MetricGroups",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The name of an Amazon Web Services CloudWatch metric group to add this fleet to. A metric group is used to aggregate the metrics for multiple fleets. You can specify an existing metric group name or set a new name to create a new metric group. A fleet can be included in only one metric group at a time. ",
			"routing": {
				"send": {
					"property": "MetricGroups",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Fleet"
					]
				}
			}
		},
		{
			"displayName": "Peer Vpc AWS Account ID",
			"name": "PeerVpcAwsAccountId",
			"type": "string",
			"default": "",
			"description": "Used when peering your Amazon GameLift fleet with a VPC, the unique identifier for the Amazon Web Services account that owns the VPC. You can find your account ID in the Amazon Web Services Management Console under account settings. ",
			"routing": {
				"send": {
					"property": "PeerVpcAwsAccountId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Fleet"
					]
				}
			}
		},
		{
			"displayName": "Peer Vpc ID",
			"name": "PeerVpcId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for a VPC with resources to be accessed by your Amazon GameLift fleet. The VPC must be in the same Region as your fleet. To look up a VPC ID, use the <a href=\"https://console.aws.amazon.com/vpc/\">VPC Dashboard</a> in the Amazon Web Services Management Console. Learn more about VPC peering in <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/vpc-peering.html\">VPC Peering with Amazon GameLift Fleets</a>.",
			"routing": {
				"send": {
					"property": "PeerVpcId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Fleet"
					]
				}
			}
		},
		{
			"displayName": "Fleet Type",
			"name": "FleetType",
			"type": "options",
			"default": "ON_DEMAND",
			"description": "Indicates whether to use On-Demand or Spot instances for this fleet. By default, this property is set to <code>ON_DEMAND</code>. Learn more about when to use <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-ec2-instances.html#gamelift-ec2-instances-spot\"> On-Demand versus Spot Instances</a>. This property cannot be changed after the fleet is created.",
			"options": [
				{
					"name": "ON DEMAND",
					"value": "ON_DEMAND"
				},
				{
					"name": "SPOT",
					"value": "SPOT"
				}
			],
			"routing": {
				"send": {
					"property": "FleetType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Fleet"
					]
				}
			}
		},
		{
			"displayName": "Instance Role Arn",
			"name": "InstanceRoleArn",
			"type": "string",
			"default": "",
			"description": "A unique identifier for an IAM role that manages access to your Amazon Web Services services. With an instance role ARN set, any application that runs on an instance in this fleet can assume the role, including install scripts, server processes, and daemons (background processes). Create a role or look up a role's ARN by using the <a href=\"https://console.aws.amazon.com/iam/\">IAM dashboard</a> in the Amazon Web Services Management Console. Learn more about using on-box credentials for your game servers at <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-resources.html\"> Access external resources from a game server</a>. This property cannot be changed after the fleet is created.",
			"routing": {
				"send": {
					"property": "InstanceRoleArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Fleet"
					]
				}
			}
		},
		{
			"displayName": "Certificate Configuration",
			"name": "CertificateConfiguration",
			"type": "json",
			"default": "{}",
			"description": "<p>Prompts Amazon GameLift to generate a TLS/SSL certificate for the fleet. Amazon GameLift uses the certificates to encrypt traffic between game clients and the game servers running on Amazon GameLift. By default, the <code>CertificateConfiguration</code> is <code>DISABLED</code>. You can't change this property after you create the fleet. </p> <p>Certificate Manager (ACM) certificates expire after 13 months. Certificate expiration can cause fleets to fail, preventing players from connecting to instances in the fleet. We recommend you replace fleets before 13 months, consider using fleet aliases for a smooth transition.</p> <note> <p>ACM isn't available in all Amazon Web Services regions. A fleet creation request with certificate generation enabled in an unsupported Region, fails with a 4xx error. For more information about the supported Regions, see <a href=\"https://docs.aws.amazon.com/acm/latest/userguide/acm-regions.html\">Supported Regions</a> in the <i>Certificate Manager User Guide</i>.</p> </note>",
			"routing": {
				"send": {
					"property": "CertificateConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Fleet"
					]
				}
			}
		},
		{
			"displayName": "Locations",
			"name": "Locations",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "<p>A set of remote locations to deploy additional instances to and manage as part of the fleet. This parameter can only be used when creating fleets in Amazon Web Services Regions that support multiple locations. You can add any Amazon GameLift-supported Amazon Web Services Region as a remote location, in the form of an Amazon Web Services Region code such as <code>us-west-2</code>. To create a fleet with instances in the home Region only, don't use this parameter. </p> <p>To use this parameter, Amazon GameLift requires you to use your home location in the request.</p>",
			"routing": {
				"send": {
					"property": "Locations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Fleet"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "A list of labels to assign to the new fleet resource. Tags are developer-defined key-value pairs. Tagging Amazon Web Services resources are useful for resource management, access management and cost allocation. For more information, see <a href=\"https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html\"> Tagging Amazon Web Services Resources</a> in the <i>Amazon Web Services General Reference</i>.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Fleet"
					]
				}
			}
		},
		{
			"displayName": "Compute Type",
			"name": "ComputeType",
			"type": "options",
			"default": "EC2",
			"description": "The type of compute resource used to host your game servers. You can use your own compute resources with Amazon GameLift Anywhere or use Amazon EC2 instances with managed Amazon GameLift. By default, this property is set to <code>EC2</code>.",
			"options": [
				{
					"name": "EC 2",
					"value": "EC2"
				},
				{
					"name": "ANYWHERE",
					"value": "ANYWHERE"
				}
			],
			"routing": {
				"send": {
					"property": "ComputeType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Fleet"
					]
				}
			}
		},
		{
			"displayName": "Anywhere Configuration",
			"name": "AnywhereConfiguration",
			"type": "json",
			"default": "{}",
			"description": "Amazon GameLift Anywhere configuration options.",
			"routing": {
				"send": {
					"property": "AnywhereConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Fleet"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Fleet"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.CreateFleetLocations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Fleet Locations"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.CreateFleetLocations",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Create Fleet Locations",
					"value": "GameLift.CreateFleetLocations"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Fleet Locations"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Fleet ID",
			"name": "FleetId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the fleet to add locations to. You can use either the fleet ID or ARN value.",
			"routing": {
				"send": {
					"property": "FleetId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Fleet Locations"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Locations",
			"name": "Locations",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "A list of locations to deploy additional instances to and manage as part of the fleet. You can add any Amazon GameLift-supported Amazon Web Services Region as a remote location, in the form of an Amazon Web Services Region code such as <code>us-west-2</code>. ",
			"routing": {
				"send": {
					"property": "Locations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Fleet Locations"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Fleet Locations"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.CreateGameServerGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Game Server Group"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.CreateGameServerGroup",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Create Game Server Group",
					"value": "GameLift.CreateGameServerGroup"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Game Server Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Game Server Group Name",
			"name": "GameServerGroupName",
			"type": "string",
			"default": "",
			"description": "An identifier for the new game server group. This value is used to generate unique ARN identifiers for the Amazon EC2 Auto Scaling group and the Amazon GameLift FleetIQ game server group. The name must be unique per Region per Amazon Web Services account.",
			"routing": {
				"send": {
					"property": "GameServerGroupName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Game Server Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Role Arn",
			"name": "RoleArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (<a href=\"https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html\">ARN</a>) for an IAM role that allows Amazon GameLift to access your Amazon EC2 Auto Scaling groups.",
			"routing": {
				"send": {
					"property": "RoleArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Game Server Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Min Size",
			"name": "MinSize",
			"type": "number",
			"default": 0,
			"description": "The minimum number of instances allowed in the Amazon EC2 Auto Scaling group. During automatic scaling events, Amazon GameLift FleetIQ and Amazon EC2 do not scale down the group below this minimum. In production, this value should be set to at least 1. After the Auto Scaling group is created, update this value directly in the Auto Scaling group using the Amazon Web Services console or APIs.",
			"routing": {
				"send": {
					"property": "MinSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Game Server Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Max Size",
			"name": "MaxSize",
			"type": "number",
			"default": 0,
			"description": "The maximum number of instances allowed in the Amazon EC2 Auto Scaling group. During automatic scaling events, Amazon GameLift FleetIQ and EC2 do not scale up the group above this maximum. After the Auto Scaling group is created, update this value directly in the Auto Scaling group using the Amazon Web Services console or APIs.",
			"routing": {
				"send": {
					"property": "MaxSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Game Server Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Launch Template",
			"name": "LaunchTemplate",
			"type": "json",
			"default": "{\n  \"LaunchTemplateName\": {},\n  \"Version\": {}\n}",
			"description": "<p>The Amazon EC2 launch template that contains configuration settings and game server code to be deployed to all instances in the game server group. You can specify the template using either the template name or ID. For help with creating a launch template, see <a href=\"https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-launch-template.html\">Creating a Launch Template for an Auto Scaling Group</a> in the <i>Amazon Elastic Compute Cloud Auto Scaling User Guide</i>. After the Auto Scaling group is created, update this value directly in the Auto Scaling group using the Amazon Web Services console or APIs.</p> <note> <p>If you specify network interfaces in your launch template, you must explicitly set the property <code>AssociatePublicIpAddress</code> to \"true\". If no network interface is specified in the launch template, Amazon GameLift FleetIQ uses your account's default VPC.</p> </note>",
			"routing": {
				"send": {
					"property": "LaunchTemplate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Game Server Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Instance Definitions",
			"name": "InstanceDefinitions",
			"type": "json",
			"default": "[\n  {\n    \"WeightedCapacity\": {}\n  }\n]",
			"description": "The Amazon EC2 instance types and sizes to use in the Auto Scaling group. The instance definitions must specify at least two different instance types that are supported by Amazon GameLift FleetIQ. For more information on instance types, see <a href=\"https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html\">EC2 Instance Types</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>. You can optionally specify capacity weighting for each instance type. If no weight value is specified for an instance type, it is set to the default value \"1\". For more information about capacity weighting, see <a href=\"https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-instance-weighting.html\"> Instance Weighting for Amazon EC2 Auto Scaling</a> in the Amazon EC2 Auto Scaling User Guide.",
			"routing": {
				"send": {
					"property": "InstanceDefinitions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Game Server Group"
					]
				}
			}
		},
		{
			"displayName": "Auto Scaling Policy",
			"name": "AutoScalingPolicy",
			"type": "json",
			"default": "{\n  \"TargetTrackingConfiguration\": {}\n}",
			"description": "Configuration settings to define a scaling policy for the Auto Scaling group that is optimized for game hosting. The scaling policy uses the metric <code>\"PercentUtilizedGameServers\"</code> to maintain a buffer of idle game servers that can immediately accommodate new games and players. After the Auto Scaling group is created, update this value directly in the Auto Scaling group using the Amazon Web Services console or APIs.",
			"routing": {
				"send": {
					"property": "AutoScalingPolicy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Game Server Group"
					]
				}
			}
		},
		{
			"displayName": "Balancing Strategy",
			"name": "BalancingStrategy",
			"type": "options",
			"default": "SPOT_ONLY",
			"description": "<p>Indicates how Amazon GameLift FleetIQ balances the use of Spot Instances and On-Demand Instances in the game server group. Method options include the following:</p> <ul> <li> <p> <code>SPOT_ONLY</code> - Only Spot Instances are used in the game server group. If Spot Instances are unavailable or not viable for game hosting, the game server group provides no hosting capacity until Spot Instances can again be used. Until then, no new instances are started, and the existing nonviable Spot Instances are terminated (after current gameplay ends) and are not replaced.</p> </li> <li> <p> <code>SPOT_PREFERRED</code> - (default value) Spot Instances are used whenever available in the game server group. If Spot Instances are unavailable, the game server group continues to provide hosting capacity by falling back to On-Demand Instances. Existing nonviable Spot Instances are terminated (after current gameplay ends) and are replaced with new On-Demand Instances.</p> </li> <li> <p> <code>ON_DEMAND_ONLY</code> - Only On-Demand Instances are used in the game server group. No Spot Instances are used, even when available, while this balancing strategy is in force.</p> </li> </ul>",
			"options": [
				{
					"name": "SPOT ONLY",
					"value": "SPOT_ONLY"
				},
				{
					"name": "SPOT PREFERRED",
					"value": "SPOT_PREFERRED"
				},
				{
					"name": "ON DEMAND ONLY",
					"value": "ON_DEMAND_ONLY"
				}
			],
			"routing": {
				"send": {
					"property": "BalancingStrategy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Game Server Group"
					]
				}
			}
		},
		{
			"displayName": "Game Server Protection Policy",
			"name": "GameServerProtectionPolicy",
			"type": "options",
			"default": "NO_PROTECTION",
			"description": "A flag that indicates whether instances in the game server group are protected from early termination. Unprotected instances that have active game servers running might be terminated during a scale-down event, causing players to be dropped from the game. Protected instances cannot be terminated while there are active game servers running except in the event of a forced game server group deletion (see ). An exception to this is with Spot Instances, which can be terminated by Amazon Web Services regardless of protection status. This property is set to <code>NO_PROTECTION</code> by default.",
			"options": [
				{
					"name": "NO PROTECTION",
					"value": "NO_PROTECTION"
				},
				{
					"name": "FULL PROTECTION",
					"value": "FULL_PROTECTION"
				}
			],
			"routing": {
				"send": {
					"property": "GameServerProtectionPolicy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Game Server Group"
					]
				}
			}
		},
		{
			"displayName": "Vpc Subnets",
			"name": "VpcSubnets",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of virtual private cloud (VPC) subnets to use with instances in the game server group. By default, all Amazon GameLift FleetIQ-supported Availability Zones are used. You can use this parameter to specify VPCs that you've set up. This property cannot be updated after the game server group is created, and the corresponding Auto Scaling group will always use the property value that is set with this request, even if the Auto Scaling group is updated directly.",
			"routing": {
				"send": {
					"property": "VpcSubnets",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Game Server Group"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "A list of labels to assign to the new game server group resource. Tags are developer-defined key-value pairs. Tagging Amazon Web Services resources is useful for resource management, access management, and cost allocation. For more information, see <a href=\"https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html\"> Tagging Amazon Web Services Resources</a> in the <i>Amazon Web Services General Reference</i>.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Game Server Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Game Server Group"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.CreateGameSession",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Game Session"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.CreateGameSession",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Create Game Session",
					"value": "GameLift.CreateGameSession"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Game Session"
					]
				}
			}
		},
		{
			"displayName": "Fleet ID",
			"name": "FleetId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the fleet to create a game session in. You can use either the fleet ID or ARN value. Each request must reference either a fleet ID or alias ID, but not both.",
			"routing": {
				"send": {
					"property": "FleetId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Game Session"
					]
				}
			}
		},
		{
			"displayName": "Alias ID",
			"name": "AliasId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the alias associated with the fleet to create a game session in. You can use either the alias ID or ARN value. Each request must reference either a fleet ID or alias ID, but not both.",
			"routing": {
				"send": {
					"property": "AliasId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Game Session"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Maximum Player Session Count",
			"name": "MaximumPlayerSessionCount",
			"type": "number",
			"default": 0,
			"description": "The maximum number of players that can be connected simultaneously to the game session.",
			"routing": {
				"send": {
					"property": "MaximumPlayerSessionCount",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Game Session"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "A descriptive label that is associated with a game session. Session names do not need to be unique.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Game Session"
					]
				}
			}
		},
		{
			"displayName": "Game Properties",
			"name": "GameProperties",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "A set of custom properties for a game session, formatted as key:value pairs. These properties are passed to a game server process with a request to start a new game session (see <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-startsession\">Start a Game Session</a>).",
			"routing": {
				"send": {
					"property": "GameProperties",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Game Session"
					]
				}
			}
		},
		{
			"displayName": "Creator ID",
			"name": "CreatorId",
			"type": "string",
			"default": "",
			"description": "<p>A unique identifier for a player or entity creating the game session. </p> <p>If you add a resource creation limit policy to a fleet, the <code>CreateGameSession</code> operation requires a <code>CreatorId</code>. Amazon GameLift limits the number of game session creation requests with the same <code>CreatorId</code> in a specified time period.</p> <p>If you your fleet doesn't have a resource creation limit policy and you provide a <code>CreatorId</code> in your <code>CreateGameSession</code> requests, Amazon GameLift limits requests to one request per <code>CreatorId</code> per second.</p> <p>To not limit <code>CreateGameSession</code> requests with the same <code>CreatorId</code>, don't provide a <code>CreatorId</code> in your <code>CreateGameSession</code> request.</p>",
			"routing": {
				"send": {
					"property": "CreatorId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Game Session"
					]
				}
			}
		},
		{
			"displayName": "Game Session ID",
			"name": "GameSessionId",
			"type": "string",
			"default": "",
			"description": "<p> <i>This parameter is deprecated. Use <code>IdempotencyToken</code> instead.</i> </p> <p>Custom string that uniquely identifies a request for a new game session. Maximum token length is 48 characters. If provided, this string is included in the new game session's ID.</p>",
			"routing": {
				"send": {
					"property": "GameSessionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Game Session"
					]
				}
			}
		},
		{
			"displayName": "Idempotency Token",
			"name": "IdempotencyToken",
			"type": "string",
			"default": "",
			"description": "Custom string that uniquely identifies the new game session request. This is useful for ensuring that game session requests with the same idempotency token are processed only once. Subsequent requests with the same string return the original <code>GameSession</code> object, with an updated status. Maximum token length is 48 characters. If provided, this string is included in the new game session's ID. A game session ARN has the following format: <code>arn:aws:gamelift:&lt;region&gt;::gamesession/&lt;fleet ID&gt;/&lt;custom ID string or idempotency token&gt;</code>. Idempotency tokens remain in use for 30 days after a game session has ended; game session objects are retained for this time period and then deleted.",
			"routing": {
				"send": {
					"property": "IdempotencyToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Game Session"
					]
				}
			}
		},
		{
			"displayName": "Game Session Data",
			"name": "GameSessionData",
			"type": "string",
			"default": "",
			"description": "A set of custom game session properties, formatted as a single string value. This data is passed to a game server process with a request to start a new game session (see <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-startsession\">Start a Game Session</a>).",
			"routing": {
				"send": {
					"property": "GameSessionData",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Game Session"
					]
				}
			}
		},
		{
			"displayName": "Location",
			"name": "Location",
			"type": "string",
			"default": "",
			"description": "A fleet's remote location to place the new game session in. If this parameter is not set, the new game session is placed in the fleet's home Region. Specify a remote location with an Amazon Web Services Region code such as <code>us-west-2</code>. ",
			"routing": {
				"send": {
					"property": "Location",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Game Session"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Game Session"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.CreateGameSessionQueue",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Game Session Queue"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.CreateGameSessionQueue",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Create Game Session Queue",
					"value": "GameLift.CreateGameSessionQueue"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Game Session Queue"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "A descriptive label that is associated with game session queue. Queue names must be unique within each Region.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Game Session Queue"
					]
				}
			}
		},
		{
			"displayName": "Timeout In Seconds",
			"name": "TimeoutInSeconds",
			"type": "number",
			"default": 0,
			"description": "The maximum time, in seconds, that a new game session placement request remains in the queue. When a request exceeds this time, the game session placement changes to a <code>TIMED_OUT</code> status.",
			"routing": {
				"send": {
					"property": "TimeoutInSeconds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Game Session Queue"
					]
				}
			}
		},
		{
			"displayName": "Player Latency Policies",
			"name": "PlayerLatencyPolicies",
			"type": "json",
			"default": "[\n  {\n    \"PolicyDurationSeconds\": {}\n  }\n]",
			"description": "A set of policies that act as a sliding cap on player latency. FleetIQ works to deliver low latency for most players in a game session. These policies ensure that no individual player can be placed into a game with unreasonably high latency. Use multiple policies to gradually relax latency requirements a step at a time. Multiple policies are applied based on their maximum allowed latency, starting with the lowest value.",
			"routing": {
				"send": {
					"property": "PlayerLatencyPolicies",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Game Session Queue"
					]
				}
			}
		},
		{
			"displayName": "Destinations",
			"name": "Destinations",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "A list of fleets and/or fleet aliases that can be used to fulfill game session placement requests in the queue. Destinations are identified by either a fleet ARN or a fleet alias ARN, and are listed in order of placement preference.",
			"routing": {
				"send": {
					"property": "Destinations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Game Session Queue"
					]
				}
			}
		},
		{
			"displayName": "Filter Configuration",
			"name": "FilterConfiguration",
			"type": "json",
			"default": "{\n  \"AllowedLocations\": [\n    null\n  ]\n}",
			"description": "A list of locations where a queue is allowed to place new game sessions. Locations are specified in the form of Amazon Web Services Region codes, such as <code>us-west-2</code>. If this parameter is not set, game sessions can be placed in any queue location. ",
			"routing": {
				"send": {
					"property": "FilterConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Game Session Queue"
					]
				}
			}
		},
		{
			"displayName": "Priority Configuration",
			"name": "PriorityConfiguration",
			"type": "json",
			"default": "{\n  \"PriorityOrder\": [\n    null\n  ],\n  \"LocationOrder\": {}\n}",
			"description": "Custom settings to use when prioritizing destinations and locations for game session placements. This configuration replaces the FleetIQ default prioritization process. Priority types that are not explicitly named will be automatically applied at the end of the prioritization process. ",
			"routing": {
				"send": {
					"property": "PriorityConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Game Session Queue"
					]
				}
			}
		},
		{
			"displayName": "Custom Event Data",
			"name": "CustomEventData",
			"type": "string",
			"default": "",
			"description": "Information to be added to all events that are related to this game session queue.",
			"routing": {
				"send": {
					"property": "CustomEventData",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Game Session Queue"
					]
				}
			}
		},
		{
			"displayName": "Notification Target",
			"name": "NotificationTarget",
			"type": "string",
			"default": "",
			"description": "An SNS topic ARN that is set up to receive game session placement notifications. See <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/queue-notification.html\"> Setting up notifications for game session placement</a>.",
			"routing": {
				"send": {
					"property": "NotificationTarget",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Game Session Queue"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "A list of labels to assign to the new game session queue resource. Tags are developer-defined key-value pairs. Tagging Amazon Web Services resources are useful for resource management, access management and cost allocation. For more information, see <a href=\"https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html\"> Tagging Amazon Web Services Resources</a> in the <i>Amazon Web Services General Reference</i>.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Game Session Queue"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Game Session Queue"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.CreateLocation",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Location"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.CreateLocation",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Create Location",
					"value": "GameLift.CreateLocation"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Location"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Location Name",
			"name": "LocationName",
			"type": "string",
			"default": "",
			"description": "A descriptive name for the custom location.",
			"routing": {
				"send": {
					"property": "LocationName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Location"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "A list of labels to assign to the new matchmaking configuration resource. Tags are developer-defined key-value pairs. Tagging Amazon Web Services resources are useful for resource management, access management and cost allocation. For more information, see <a href=\"https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html\"> Tagging Amazon Web Services Resources</a> in the <i>Amazon Web Services General Rareference</i>.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Location"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Location"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.CreateMatchmakingConfiguration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Matchmaking Configuration"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.CreateMatchmakingConfiguration",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Create Matchmaking Configuration",
					"value": "GameLift.CreateMatchmakingConfiguration"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Matchmaking Configuration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the matchmaking configuration. This name is used to identify the configuration associated with a matchmaking request or ticket.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Matchmaking Configuration"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "A human-readable description of the matchmaking configuration. ",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Matchmaking Configuration"
					]
				}
			}
		},
		{
			"displayName": "Game Session Queue Arns",
			"name": "GameSessionQueueArns",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The Amazon Resource Name (<a href=\"https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html\">ARN</a>) that is assigned to a Amazon GameLift game session queue resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::gamesessionqueue/&lt;queue name&gt;</code>. Queues can be located in any Region. Queues are used to start new Amazon GameLift-hosted game sessions for matches that are created with this matchmaking configuration. If <code>FlexMatchMode</code> is set to <code>STANDALONE</code>, do not set this parameter. ",
			"routing": {
				"send": {
					"property": "GameSessionQueueArns",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Matchmaking Configuration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Request Timeout Seconds",
			"name": "RequestTimeoutSeconds",
			"type": "number",
			"default": 0,
			"description": "The maximum duration, in seconds, that a matchmaking ticket can remain in process before timing out. Requests that fail due to timing out can be resubmitted as needed.",
			"routing": {
				"send": {
					"property": "RequestTimeoutSeconds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Matchmaking Configuration"
					]
				}
			}
		},
		{
			"displayName": "Acceptance Timeout Seconds",
			"name": "AcceptanceTimeoutSeconds",
			"type": "number",
			"default": 0,
			"description": "The length of time (in seconds) to wait for players to accept a proposed match, if acceptance is required. ",
			"routing": {
				"send": {
					"property": "AcceptanceTimeoutSeconds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Matchmaking Configuration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Acceptance Required",
			"name": "AcceptanceRequired",
			"type": "boolean",
			"default": true,
			"description": "A flag that determines whether a match that was created with this configuration must be accepted by the matched players. To require acceptance, set to <code>TRUE</code>. With this option enabled, matchmaking tickets use the status <code>REQUIRES_ACCEPTANCE</code> to indicate when a completed potential match is waiting for player acceptance. ",
			"routing": {
				"send": {
					"property": "AcceptanceRequired",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Matchmaking Configuration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Rule Set Name",
			"name": "RuleSetName",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the matchmaking rule set to use with this configuration. You can use either the rule set name or ARN value. A matchmaking configuration can only use rule sets that are defined in the same Region.",
			"routing": {
				"send": {
					"property": "RuleSetName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Matchmaking Configuration"
					]
				}
			}
		},
		{
			"displayName": "Notification Target",
			"name": "NotificationTarget",
			"type": "string",
			"default": "",
			"description": "An SNS topic ARN that is set up to receive matchmaking notifications. See <a href=\"https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-notification.html\"> Setting up notifications for matchmaking</a> for more information.",
			"routing": {
				"send": {
					"property": "NotificationTarget",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Matchmaking Configuration"
					]
				}
			}
		},
		{
			"displayName": "Additional Player Count",
			"name": "AdditionalPlayerCount",
			"type": "number",
			"default": 0,
			"description": "The number of player slots in a match to keep open for future players. For example, if the configuration's rule set specifies a match for a single 12-person team, and the additional player count is set to 2, only 10 players are selected for the match. This parameter is not used if <code>FlexMatchMode</code> is set to <code>STANDALONE</code>.",
			"routing": {
				"send": {
					"property": "AdditionalPlayerCount",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Matchmaking Configuration"
					]
				}
			}
		},
		{
			"displayName": "Custom Event Data",
			"name": "CustomEventData",
			"type": "string",
			"default": "",
			"description": "Information to be added to all events related to this matchmaking configuration. ",
			"routing": {
				"send": {
					"property": "CustomEventData",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Matchmaking Configuration"
					]
				}
			}
		},
		{
			"displayName": "Game Properties",
			"name": "GameProperties",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "A set of custom properties for a game session, formatted as key:value pairs. These properties are passed to a game server process with a request to start a new game session (see <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-startsession\">Start a Game Session</a>). This information is added to the new <code>GameSession</code> object that is created for a successful match. This parameter is not used if <code>FlexMatchMode</code> is set to <code>STANDALONE</code>.",
			"routing": {
				"send": {
					"property": "GameProperties",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Matchmaking Configuration"
					]
				}
			}
		},
		{
			"displayName": "Game Session Data",
			"name": "GameSessionData",
			"type": "string",
			"default": "",
			"description": "A set of custom game session properties, formatted as a single string value. This data is passed to a game server process with a request to start a new game session (see <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-startsession\">Start a Game Session</a>). This information is added to the new <code>GameSession</code> object that is created for a successful match. This parameter is not used if <code>FlexMatchMode</code> is set to <code>STANDALONE</code>.",
			"routing": {
				"send": {
					"property": "GameSessionData",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Matchmaking Configuration"
					]
				}
			}
		},
		{
			"displayName": "Backfill Mode",
			"name": "BackfillMode",
			"type": "options",
			"default": "AUTOMATIC",
			"description": "The method used to backfill game sessions that are created with this matchmaking configuration. Specify <code>MANUAL</code> when your game manages backfill requests manually or does not use the match backfill feature. Specify <code>AUTOMATIC</code> to have Amazon GameLift create a backfill request whenever a game session has one or more open slots. Learn more about manual and automatic backfill in <a href=\"https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-backfill.html\"> Backfill Existing Games with FlexMatch</a>. Automatic backfill is not available when <code>FlexMatchMode</code> is set to <code>STANDALONE</code>.",
			"options": [
				{
					"name": "AUTOMATIC",
					"value": "AUTOMATIC"
				},
				{
					"name": "MANUAL",
					"value": "MANUAL"
				}
			],
			"routing": {
				"send": {
					"property": "BackfillMode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Matchmaking Configuration"
					]
				}
			}
		},
		{
			"displayName": "Flex Match Mode",
			"name": "FlexMatchMode",
			"type": "options",
			"default": "STANDALONE",
			"description": "<p>Indicates whether this matchmaking configuration is being used with Amazon GameLift hosting or as a standalone matchmaking solution. </p> <ul> <li> <p> <b>STANDALONE</b> - FlexMatch forms matches and returns match information, including players and team assignments, in a <a href=\"https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-events.html#match-events-matchmakingsucceeded\"> MatchmakingSucceeded</a> event.</p> </li> <li> <p> <b>WITH_QUEUE</b> - FlexMatch forms matches and uses the specified Amazon GameLift queue to start a game session for the match. </p> </li> </ul>",
			"options": [
				{
					"name": "STANDALONE",
					"value": "STANDALONE"
				},
				{
					"name": "WITH QUEUE",
					"value": "WITH_QUEUE"
				}
			],
			"routing": {
				"send": {
					"property": "FlexMatchMode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Matchmaking Configuration"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "A list of labels to assign to the new matchmaking configuration resource. Tags are developer-defined key-value pairs. Tagging Amazon Web Services resources are useful for resource management, access management and cost allocation. For more information, see <a href=\"https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html\"> Tagging Amazon Web Services Resources</a> in the <i>Amazon Web Services General Reference</i>.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Matchmaking Configuration"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Matchmaking Configuration"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.CreateMatchmakingRuleSet",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Matchmaking Rule Set"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.CreateMatchmakingRuleSet",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Create Matchmaking Rule Set",
					"value": "GameLift.CreateMatchmakingRuleSet"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Matchmaking Rule Set"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the matchmaking rule set. A matchmaking configuration identifies the rule set it uses by this name value. Note that the rule set name is different from the optional <code>name</code> field in the rule set body.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Matchmaking Rule Set"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Rule Set Body",
			"name": "RuleSetBody",
			"type": "string",
			"default": "",
			"description": "A collection of matchmaking rules, formatted as a JSON string. Comments are not allowed in JSON, but most elements support a description field.",
			"routing": {
				"send": {
					"property": "RuleSetBody",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Matchmaking Rule Set"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "A list of labels to assign to the new matchmaking rule set resource. Tags are developer-defined key-value pairs. Tagging Amazon Web Services resources are useful for resource management, access management and cost allocation. For more information, see <a href=\"https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html\"> Tagging Amazon Web Services Resources</a> in the <i>Amazon Web Services General Reference</i>.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Matchmaking Rule Set"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Matchmaking Rule Set"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.CreatePlayerSession",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Player Session"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.CreatePlayerSession",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Create Player Session",
					"value": "GameLift.CreatePlayerSession"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Player Session"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Game Session ID",
			"name": "GameSessionId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the game session to add a player to.",
			"routing": {
				"send": {
					"property": "GameSessionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Player Session"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Player ID",
			"name": "PlayerId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for a player. Player IDs are developer-defined.",
			"routing": {
				"send": {
					"property": "PlayerId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Player Session"
					]
				}
			}
		},
		{
			"displayName": "Player Data",
			"name": "PlayerData",
			"type": "string",
			"default": "",
			"description": "Developer-defined information related to a player. Amazon GameLift does not use this data, so it can be formatted as needed for use in the game.",
			"routing": {
				"send": {
					"property": "PlayerData",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Player Session"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Player Session"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.CreatePlayerSessions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Player Sessions"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.CreatePlayerSessions",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Create Player Sessions",
					"value": "GameLift.CreatePlayerSessions"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Player Sessions"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Game Session ID",
			"name": "GameSessionId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the game session to add players to.",
			"routing": {
				"send": {
					"property": "GameSessionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Player Sessions"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Player Ids",
			"name": "PlayerIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "List of unique identifiers for the players to be added.",
			"routing": {
				"send": {
					"property": "PlayerIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Player Sessions"
					]
				}
			}
		},
		{
			"displayName": "Player Data Map",
			"name": "PlayerDataMap",
			"type": "json",
			"default": "{}",
			"description": "Map of string pairs, each specifying a player ID and a set of developer-defined information related to the player. Amazon GameLift does not use this data, so it can be formatted as needed for use in the game. Any player data strings for player IDs that are not included in the <code>PlayerIds</code> parameter are ignored. ",
			"routing": {
				"send": {
					"property": "PlayerDataMap",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Player Sessions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Player Sessions"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.CreateScript",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Script"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.CreateScript",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Create Script",
					"value": "GameLift.CreateScript"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Script"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "A descriptive label that is associated with a script. Script names don't need to be unique. You can use <a href=\"https://docs.aws.amazon.com/gamelift/latest/apireference/API_UpdateScript.html\">UpdateScript</a> to change this value later. ",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Script"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"type": "string",
			"default": "",
			"description": "Version information associated with a build or script. Version strings don't need to be unique. You can use <a href=\"https://docs.aws.amazon.com/gamelift/latest/apireference/API_UpdateScript.html\">UpdateScript</a> to change this value later. ",
			"routing": {
				"send": {
					"property": "Version",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Script"
					]
				}
			}
		},
		{
			"displayName": "Storage Location",
			"name": "StorageLocation",
			"type": "json",
			"default": "{\n  \"Key\": {},\n  \"RoleArn\": {},\n  \"ObjectVersion\": {}\n}",
			"description": "The location of the Amazon S3 bucket where a zipped file containing your Realtime scripts is stored. The storage location must specify the Amazon S3 bucket name, the zip file name (the \"key\"), and a role ARN that allows Amazon GameLift to access the Amazon S3 storage location. The S3 bucket must be in the same Region where you want to create a new script. By default, Amazon GameLift uploads the latest version of the zip file; if you have S3 object versioning turned on, you can use the <code>ObjectVersion</code> parameter to specify an earlier version. ",
			"routing": {
				"send": {
					"property": "StorageLocation",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Script"
					]
				}
			}
		},
		{
			"displayName": "Zip File",
			"name": "ZipFile",
			"type": "string",
			"default": "",
			"description": "<p>A data object containing your Realtime scripts and dependencies as a zip file. The zip file can have one or multiple files. Maximum size of a zip file is 5 MB.</p> <p>When using the Amazon Web Services CLI tool to create a script, this parameter is set to the zip file name. It must be prepended with the string \"fileb://\" to indicate that the file data is a binary object. For example: <code>--zip-file fileb://myRealtimeScript.zip</code>.</p>",
			"routing": {
				"send": {
					"property": "ZipFile",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Script"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "A list of labels to assign to the new script resource. Tags are developer-defined key-value pairs. Tagging Amazon Web Services resources are useful for resource management, access management and cost allocation. For more information, see <a href=\"https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html\"> Tagging Amazon Web Services Resources</a> in the <i>Amazon Web Services General Reference</i>. Once the resource is created, you can use <a href=\"https://docs.aws.amazon.com/gamelift/latest/apireference/API_TagResource.html\">TagResource</a>, <a href=\"https://docs.aws.amazon.com/gamelift/latest/apireference/API_UntagResource.html\">UntagResource</a>, and <a href=\"https://docs.aws.amazon.com/gamelift/latest/apireference/API_ListTagsForResource.html\">ListTagsForResource</a> to add, remove, and view tags. The maximum tag limit may be lower than stated. See the Amazon Web Services General Reference for actual tagging limits.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Script"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Script"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.CreateVpcPeeringAuthorization",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Vpc Peering Authorization"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.CreateVpcPeeringAuthorization",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Create Vpc Peering Authorization",
					"value": "GameLift.CreateVpcPeeringAuthorization"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Vpc Peering Authorization"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Game Lift AWS Account ID",
			"name": "GameLiftAwsAccountId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the Amazon Web Services account that you use to manage your Amazon GameLift fleet. You can find your Account ID in the Amazon Web Services Management Console under account settings.",
			"routing": {
				"send": {
					"property": "GameLiftAwsAccountId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Vpc Peering Authorization"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Peer Vpc ID",
			"name": "PeerVpcId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for a VPC with resources to be accessed by your Amazon GameLift fleet. The VPC must be in the same Region as your fleet. To look up a VPC ID, use the <a href=\"https://console.aws.amazon.com/vpc/\">VPC Dashboard</a> in the Amazon Web Services Management Console. Learn more about VPC peering in <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/vpc-peering.html\">VPC Peering with Amazon GameLift Fleets</a>.",
			"routing": {
				"send": {
					"property": "PeerVpcId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Vpc Peering Authorization"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Vpc Peering Authorization"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.CreateVpcPeeringConnection",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Vpc Peering Connection"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.CreateVpcPeeringConnection",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Create Vpc Peering Connection",
					"value": "GameLift.CreateVpcPeeringConnection"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Vpc Peering Connection"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Fleet ID",
			"name": "FleetId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the fleet. You can use either the fleet ID or ARN value. This tells Amazon GameLift which GameLift VPC to peer with. ",
			"routing": {
				"send": {
					"property": "FleetId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Vpc Peering Connection"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Peer Vpc AWS Account ID",
			"name": "PeerVpcAwsAccountId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the Amazon Web Services account with the VPC that you want to peer your Amazon GameLift fleet with. You can find your Account ID in the Amazon Web Services Management Console under account settings.",
			"routing": {
				"send": {
					"property": "PeerVpcAwsAccountId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Vpc Peering Connection"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Peer Vpc ID",
			"name": "PeerVpcId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for a VPC with resources to be accessed by your Amazon GameLift fleet. The VPC must be in the same Region as your fleet. To look up a VPC ID, use the <a href=\"https://console.aws.amazon.com/vpc/\">VPC Dashboard</a> in the Amazon Web Services Management Console. Learn more about VPC peering in <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/vpc-peering.html\">VPC Peering with Amazon GameLift Fleets</a>.",
			"routing": {
				"send": {
					"property": "PeerVpcId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Vpc Peering Connection"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Vpc Peering Connection"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.DeleteAlias",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Alias"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.DeleteAlias",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Delete Alias",
					"value": "GameLift.DeleteAlias"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Alias"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Alias ID",
			"name": "AliasId",
			"type": "string",
			"default": "",
			"description": "A unique identifier of the alias that you want to delete. You can use either the alias ID or ARN value.",
			"routing": {
				"send": {
					"property": "AliasId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Alias"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Alias"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.DeleteBuild",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Build"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.DeleteBuild",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Delete Build",
					"value": "GameLift.DeleteBuild"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Build"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Build ID",
			"name": "BuildId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the build to delete. You can use either the build ID or ARN value. ",
			"routing": {
				"send": {
					"property": "BuildId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Build"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Build"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.DeleteFleet",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Fleet"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.DeleteFleet",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Delete Fleet",
					"value": "GameLift.DeleteFleet"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Fleet"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Fleet ID",
			"name": "FleetId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the fleet to be deleted. You can use either the fleet ID or ARN value.",
			"routing": {
				"send": {
					"property": "FleetId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Fleet"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Fleet"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.DeleteFleetLocations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Fleet Locations"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.DeleteFleetLocations",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Delete Fleet Locations",
					"value": "GameLift.DeleteFleetLocations"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Fleet Locations"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Fleet ID",
			"name": "FleetId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the fleet to delete locations for. You can use either the fleet ID or ARN value.",
			"routing": {
				"send": {
					"property": "FleetId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Fleet Locations"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Locations",
			"name": "Locations",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The list of fleet locations to delete. Specify locations in the form of an Amazon Web Services Region code, such as <code>us-west-2</code>.",
			"routing": {
				"send": {
					"property": "Locations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Fleet Locations"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Fleet Locations"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.DeleteGameServerGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Game Server Group"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.DeleteGameServerGroup",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Delete Game Server Group",
					"value": "GameLift.DeleteGameServerGroup"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Game Server Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Game Server Group Name",
			"name": "GameServerGroupName",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the game server group. Use either the name or ARN value.",
			"routing": {
				"send": {
					"property": "GameServerGroupName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Game Server Group"
					]
				}
			}
		},
		{
			"displayName": "Delete Option",
			"name": "DeleteOption",
			"type": "options",
			"default": "SAFE_DELETE",
			"description": "<p>The type of delete to perform. Options include the following:</p> <ul> <li> <p> <code>SAFE_DELETE</code> – (default) Terminates the game server group and Amazon EC2 Auto Scaling group only when it has no game servers that are in <code>UTILIZED</code> status.</p> </li> <li> <p> <code>FORCE_DELETE</code> – Terminates the game server group, including all active game servers regardless of their utilization status, and the Amazon EC2 Auto Scaling group. </p> </li> <li> <p> <code>RETAIN</code> – Does a safe delete of the game server group but retains the Amazon EC2 Auto Scaling group as is.</p> </li> </ul>",
			"options": [
				{
					"name": "SAFE DELETE",
					"value": "SAFE_DELETE"
				},
				{
					"name": "FORCE DELETE",
					"value": "FORCE_DELETE"
				},
				{
					"name": "RETAIN",
					"value": "RETAIN"
				}
			],
			"routing": {
				"send": {
					"property": "DeleteOption",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Game Server Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Game Server Group"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.DeleteGameSessionQueue",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Game Session Queue"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.DeleteGameSessionQueue",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Delete Game Session Queue",
					"value": "GameLift.DeleteGameSessionQueue"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Game Session Queue"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "A descriptive label that is associated with game session queue. Queue names must be unique within each Region. You can use either the queue ID or ARN value. ",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Game Session Queue"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Game Session Queue"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.DeleteLocation",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Location"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.DeleteLocation",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Delete Location",
					"value": "GameLift.DeleteLocation"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Location"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Location Name",
			"name": "LocationName",
			"type": "string",
			"default": "",
			"description": "The location name of the custom location to be deleted.",
			"routing": {
				"send": {
					"property": "LocationName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Location"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Location"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.DeleteMatchmakingConfiguration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Matchmaking Configuration"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.DeleteMatchmakingConfiguration",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Delete Matchmaking Configuration",
					"value": "GameLift.DeleteMatchmakingConfiguration"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Matchmaking Configuration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the matchmaking configuration. You can use either the configuration name or ARN value.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Matchmaking Configuration"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Matchmaking Configuration"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.DeleteMatchmakingRuleSet",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Matchmaking Rule Set"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.DeleteMatchmakingRuleSet",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Delete Matchmaking Rule Set",
					"value": "GameLift.DeleteMatchmakingRuleSet"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Matchmaking Rule Set"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the matchmaking rule set to be deleted. (Note: The rule set name is different from the optional \"name\" field in the rule set body.) You can use either the rule set name or ARN value.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Matchmaking Rule Set"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Matchmaking Rule Set"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.DeleteScalingPolicy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Scaling Policy"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.DeleteScalingPolicy",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Delete Scaling Policy",
					"value": "GameLift.DeleteScalingPolicy"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Scaling Policy"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "A descriptive label that is associated with a fleet's scaling policy. Policy names do not need to be unique.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Scaling Policy"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Fleet ID",
			"name": "FleetId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the fleet to be deleted. You can use either the fleet ID or ARN value.",
			"routing": {
				"send": {
					"property": "FleetId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Scaling Policy"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Scaling Policy"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.DeleteScript",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Script"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.DeleteScript",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Delete Script",
					"value": "GameLift.DeleteScript"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Script"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Script ID",
			"name": "ScriptId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the Realtime script to delete. You can use either the script ID or ARN value.",
			"routing": {
				"send": {
					"property": "ScriptId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Script"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Script"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.DeleteVpcPeeringAuthorization",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Vpc Peering Authorization"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.DeleteVpcPeeringAuthorization",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Delete Vpc Peering Authorization",
					"value": "GameLift.DeleteVpcPeeringAuthorization"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Vpc Peering Authorization"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Game Lift AWS Account ID",
			"name": "GameLiftAwsAccountId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the Amazon Web Services account that you use to manage your Amazon GameLift fleet. You can find your Account ID in the Amazon Web Services Management Console under account settings.",
			"routing": {
				"send": {
					"property": "GameLiftAwsAccountId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Vpc Peering Authorization"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Peer Vpc ID",
			"name": "PeerVpcId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for a VPC with resources to be accessed by your Amazon GameLift fleet. The VPC must be in the same Region as your fleet. To look up a VPC ID, use the <a href=\"https://console.aws.amazon.com/vpc/\">VPC Dashboard</a> in the Amazon Web Services Management Console. Learn more about VPC peering in <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/vpc-peering.html\">VPC Peering with Amazon GameLift Fleets</a>.",
			"routing": {
				"send": {
					"property": "PeerVpcId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Vpc Peering Authorization"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Vpc Peering Authorization"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.DeleteVpcPeeringConnection",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Vpc Peering Connection"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.DeleteVpcPeeringConnection",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Delete Vpc Peering Connection",
					"value": "GameLift.DeleteVpcPeeringConnection"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Vpc Peering Connection"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Fleet ID",
			"name": "FleetId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the fleet. This fleet specified must match the fleet referenced in the VPC peering connection record. You can use either the fleet ID or ARN value.",
			"routing": {
				"send": {
					"property": "FleetId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Vpc Peering Connection"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Vpc Peering Connection ID",
			"name": "VpcPeeringConnectionId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for a VPC peering connection.",
			"routing": {
				"send": {
					"property": "VpcPeeringConnectionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Vpc Peering Connection"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Vpc Peering Connection"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.DeregisterCompute",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Deregister Compute"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.DeregisterCompute",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Deregister Compute",
					"value": "GameLift.DeregisterCompute"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Deregister Compute"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Fleet ID",
			"name": "FleetId",
			"type": "string",
			"default": "",
			"description": "&gt;A unique identifier for the fleet the compute resource is registered to.",
			"routing": {
				"send": {
					"property": "FleetId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Deregister Compute"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Compute Name",
			"name": "ComputeName",
			"type": "string",
			"default": "",
			"description": "The name of the compute resource you want to delete.",
			"routing": {
				"send": {
					"property": "ComputeName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Deregister Compute"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Deregister Compute"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.DeregisterGameServer",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Deregister Game Server"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.DeregisterGameServer",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Deregister Game Server",
					"value": "GameLift.DeregisterGameServer"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Deregister Game Server"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Game Server Group Name",
			"name": "GameServerGroupName",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the game server group where the game server is running.",
			"routing": {
				"send": {
					"property": "GameServerGroupName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Deregister Game Server"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Game Server ID",
			"name": "GameServerId",
			"type": "string",
			"default": "",
			"description": "A custom string that uniquely identifies the game server to deregister.",
			"routing": {
				"send": {
					"property": "GameServerId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Deregister Game Server"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Deregister Game Server"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.DescribeAlias",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Alias"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.DescribeAlias",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Describe Alias",
					"value": "GameLift.DescribeAlias"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Alias"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Alias ID",
			"name": "AliasId",
			"type": "string",
			"default": "",
			"description": "The unique identifier for the fleet alias that you want to retrieve. You can use either the alias ID or ARN value. ",
			"routing": {
				"send": {
					"property": "AliasId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Alias"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Alias"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.DescribeBuild",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Build"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.DescribeBuild",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Describe Build",
					"value": "GameLift.DescribeBuild"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Build"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Build ID",
			"name": "BuildId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the build to retrieve properties for. You can use either the build ID or ARN value. ",
			"routing": {
				"send": {
					"property": "BuildId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Build"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Build"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.DescribeCompute",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Compute"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.DescribeCompute",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Describe Compute",
					"value": "GameLift.DescribeCompute"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Compute"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Fleet ID",
			"name": "FleetId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the fleet the compute is registered to.",
			"routing": {
				"send": {
					"property": "FleetId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Compute"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Compute Name",
			"name": "ComputeName",
			"type": "string",
			"default": "",
			"description": "A descriptive label that is associated with the compute resource registered to your fleet.",
			"routing": {
				"send": {
					"property": "ComputeName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Compute"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Compute"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.DescribeEC2InstanceLimits",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe EC 2 Instance Limits"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.DescribeEC2InstanceLimits",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Describe EC 2 Instance Limits",
					"value": "GameLift.DescribeEC2InstanceLimits"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe EC 2 Instance Limits"
					]
				}
			}
		},
		{
			"displayName": "EC 2 Instance Type",
			"name": "EC2InstanceType",
			"type": "options",
			"default": "t2.micro",
			"description": "Name of an Amazon EC2 instance type that is supported in Amazon GameLift. A fleet instance type determines the computing resources of each instance in the fleet, including CPU, memory, storage, and networking capacity. Do not specify a value for this parameter to retrieve limits for all instance types.",
			"options": [
				{
					"name": "T 2 Micro",
					"value": "t2.micro"
				},
				{
					"name": "T 2 Small",
					"value": "t2.small"
				},
				{
					"name": "T 2 Medium",
					"value": "t2.medium"
				},
				{
					"name": "T 2 Large",
					"value": "t2.large"
				},
				{
					"name": "C 3 Large",
					"value": "c3.large"
				},
				{
					"name": "C 3 Xlarge",
					"value": "c3.xlarge"
				},
				{
					"name": "C 3 2 Xlarge",
					"value": "c3.2xlarge"
				},
				{
					"name": "C 3 4 Xlarge",
					"value": "c3.4xlarge"
				},
				{
					"name": "C 3 8 Xlarge",
					"value": "c3.8xlarge"
				},
				{
					"name": "C 4 Large",
					"value": "c4.large"
				},
				{
					"name": "C 4 Xlarge",
					"value": "c4.xlarge"
				},
				{
					"name": "C 4 2 Xlarge",
					"value": "c4.2xlarge"
				},
				{
					"name": "C 4 4 Xlarge",
					"value": "c4.4xlarge"
				},
				{
					"name": "C 4 8 Xlarge",
					"value": "c4.8xlarge"
				},
				{
					"name": "C 5 Large",
					"value": "c5.large"
				},
				{
					"name": "C 5 Xlarge",
					"value": "c5.xlarge"
				},
				{
					"name": "C 5 2 Xlarge",
					"value": "c5.2xlarge"
				},
				{
					"name": "C 5 4 Xlarge",
					"value": "c5.4xlarge"
				},
				{
					"name": "C 5 9 Xlarge",
					"value": "c5.9xlarge"
				},
				{
					"name": "C 5 12 Xlarge",
					"value": "c5.12xlarge"
				},
				{
					"name": "C 5 18 Xlarge",
					"value": "c5.18xlarge"
				},
				{
					"name": "C 5 24 Xlarge",
					"value": "c5.24xlarge"
				},
				{
					"name": "C 5 A Large",
					"value": "c5a.large"
				},
				{
					"name": "C 5 A Xlarge",
					"value": "c5a.xlarge"
				},
				{
					"name": "C 5 A 2 Xlarge",
					"value": "c5a.2xlarge"
				},
				{
					"name": "C 5 A 4 Xlarge",
					"value": "c5a.4xlarge"
				},
				{
					"name": "C 5 A 8 Xlarge",
					"value": "c5a.8xlarge"
				},
				{
					"name": "C 5 A 12 Xlarge",
					"value": "c5a.12xlarge"
				},
				{
					"name": "C 5 A 16 Xlarge",
					"value": "c5a.16xlarge"
				},
				{
					"name": "C 5 A 24 Xlarge",
					"value": "c5a.24xlarge"
				},
				{
					"name": "R 3 Large",
					"value": "r3.large"
				},
				{
					"name": "R 3 Xlarge",
					"value": "r3.xlarge"
				},
				{
					"name": "R 3 2 Xlarge",
					"value": "r3.2xlarge"
				},
				{
					"name": "R 3 4 Xlarge",
					"value": "r3.4xlarge"
				},
				{
					"name": "R 3 8 Xlarge",
					"value": "r3.8xlarge"
				},
				{
					"name": "R 4 Large",
					"value": "r4.large"
				},
				{
					"name": "R 4 Xlarge",
					"value": "r4.xlarge"
				},
				{
					"name": "R 4 2 Xlarge",
					"value": "r4.2xlarge"
				},
				{
					"name": "R 4 4 Xlarge",
					"value": "r4.4xlarge"
				},
				{
					"name": "R 4 8 Xlarge",
					"value": "r4.8xlarge"
				},
				{
					"name": "R 4 16 Xlarge",
					"value": "r4.16xlarge"
				},
				{
					"name": "R 5 Large",
					"value": "r5.large"
				},
				{
					"name": "R 5 Xlarge",
					"value": "r5.xlarge"
				},
				{
					"name": "R 5 2 Xlarge",
					"value": "r5.2xlarge"
				},
				{
					"name": "R 5 4 Xlarge",
					"value": "r5.4xlarge"
				},
				{
					"name": "R 5 8 Xlarge",
					"value": "r5.8xlarge"
				},
				{
					"name": "R 5 12 Xlarge",
					"value": "r5.12xlarge"
				},
				{
					"name": "R 5 16 Xlarge",
					"value": "r5.16xlarge"
				},
				{
					"name": "R 5 24 Xlarge",
					"value": "r5.24xlarge"
				},
				{
					"name": "R 5 A Large",
					"value": "r5a.large"
				},
				{
					"name": "R 5 A Xlarge",
					"value": "r5a.xlarge"
				},
				{
					"name": "R 5 A 2 Xlarge",
					"value": "r5a.2xlarge"
				},
				{
					"name": "R 5 A 4 Xlarge",
					"value": "r5a.4xlarge"
				},
				{
					"name": "R 5 A 8 Xlarge",
					"value": "r5a.8xlarge"
				},
				{
					"name": "R 5 A 12 Xlarge",
					"value": "r5a.12xlarge"
				},
				{
					"name": "R 5 A 16 Xlarge",
					"value": "r5a.16xlarge"
				},
				{
					"name": "R 5 A 24 Xlarge",
					"value": "r5a.24xlarge"
				},
				{
					"name": "M 3 Medium",
					"value": "m3.medium"
				},
				{
					"name": "M 3 Large",
					"value": "m3.large"
				},
				{
					"name": "M 3 Xlarge",
					"value": "m3.xlarge"
				},
				{
					"name": "M 3 2 Xlarge",
					"value": "m3.2xlarge"
				},
				{
					"name": "M 4 Large",
					"value": "m4.large"
				},
				{
					"name": "M 4 Xlarge",
					"value": "m4.xlarge"
				},
				{
					"name": "M 4 2 Xlarge",
					"value": "m4.2xlarge"
				},
				{
					"name": "M 4 4 Xlarge",
					"value": "m4.4xlarge"
				},
				{
					"name": "M 4 10 Xlarge",
					"value": "m4.10xlarge"
				},
				{
					"name": "M 5 Large",
					"value": "m5.large"
				},
				{
					"name": "M 5 Xlarge",
					"value": "m5.xlarge"
				},
				{
					"name": "M 5 2 Xlarge",
					"value": "m5.2xlarge"
				},
				{
					"name": "M 5 4 Xlarge",
					"value": "m5.4xlarge"
				},
				{
					"name": "M 5 8 Xlarge",
					"value": "m5.8xlarge"
				},
				{
					"name": "M 5 12 Xlarge",
					"value": "m5.12xlarge"
				},
				{
					"name": "M 5 16 Xlarge",
					"value": "m5.16xlarge"
				},
				{
					"name": "M 5 24 Xlarge",
					"value": "m5.24xlarge"
				},
				{
					"name": "M 5 A Large",
					"value": "m5a.large"
				},
				{
					"name": "M 5 A Xlarge",
					"value": "m5a.xlarge"
				},
				{
					"name": "M 5 A 2 Xlarge",
					"value": "m5a.2xlarge"
				},
				{
					"name": "M 5 A 4 Xlarge",
					"value": "m5a.4xlarge"
				},
				{
					"name": "M 5 A 8 Xlarge",
					"value": "m5a.8xlarge"
				},
				{
					"name": "M 5 A 12 Xlarge",
					"value": "m5a.12xlarge"
				},
				{
					"name": "M 5 A 16 Xlarge",
					"value": "m5a.16xlarge"
				},
				{
					"name": "M 5 A 24 Xlarge",
					"value": "m5a.24xlarge"
				},
				{
					"name": "C 5 D Large",
					"value": "c5d.large"
				},
				{
					"name": "C 5 D Xlarge",
					"value": "c5d.xlarge"
				},
				{
					"name": "C 5 D 2 Xlarge",
					"value": "c5d.2xlarge"
				},
				{
					"name": "C 5 D 4 Xlarge",
					"value": "c5d.4xlarge"
				},
				{
					"name": "C 5 D 9 Xlarge",
					"value": "c5d.9xlarge"
				},
				{
					"name": "C 5 D 12 Xlarge",
					"value": "c5d.12xlarge"
				},
				{
					"name": "C 5 D 18 Xlarge",
					"value": "c5d.18xlarge"
				},
				{
					"name": "C 5 D 24 Xlarge",
					"value": "c5d.24xlarge"
				},
				{
					"name": "C 6 A Large",
					"value": "c6a.large"
				},
				{
					"name": "C 6 A Xlarge",
					"value": "c6a.xlarge"
				},
				{
					"name": "C 6 A 2 Xlarge",
					"value": "c6a.2xlarge"
				},
				{
					"name": "C 6 A 4 Xlarge",
					"value": "c6a.4xlarge"
				},
				{
					"name": "C 6 A 8 Xlarge",
					"value": "c6a.8xlarge"
				},
				{
					"name": "C 6 A 12 Xlarge",
					"value": "c6a.12xlarge"
				},
				{
					"name": "C 6 A 16 Xlarge",
					"value": "c6a.16xlarge"
				},
				{
					"name": "C 6 A 24 Xlarge",
					"value": "c6a.24xlarge"
				},
				{
					"name": "C 6 I Large",
					"value": "c6i.large"
				},
				{
					"name": "C 6 I Xlarge",
					"value": "c6i.xlarge"
				},
				{
					"name": "C 6 I 2 Xlarge",
					"value": "c6i.2xlarge"
				},
				{
					"name": "C 6 I 4 Xlarge",
					"value": "c6i.4xlarge"
				},
				{
					"name": "C 6 I 8 Xlarge",
					"value": "c6i.8xlarge"
				},
				{
					"name": "C 6 I 12 Xlarge",
					"value": "c6i.12xlarge"
				},
				{
					"name": "C 6 I 16 Xlarge",
					"value": "c6i.16xlarge"
				},
				{
					"name": "C 6 I 24 Xlarge",
					"value": "c6i.24xlarge"
				},
				{
					"name": "R 5 D Large",
					"value": "r5d.large"
				},
				{
					"name": "R 5 D Xlarge",
					"value": "r5d.xlarge"
				},
				{
					"name": "R 5 D 2 Xlarge",
					"value": "r5d.2xlarge"
				},
				{
					"name": "R 5 D 4 Xlarge",
					"value": "r5d.4xlarge"
				},
				{
					"name": "R 5 D 8 Xlarge",
					"value": "r5d.8xlarge"
				},
				{
					"name": "R 5 D 12 Xlarge",
					"value": "r5d.12xlarge"
				},
				{
					"name": "R 5 D 16 Xlarge",
					"value": "r5d.16xlarge"
				},
				{
					"name": "R 5 D 24 Xlarge",
					"value": "r5d.24xlarge"
				}
			],
			"routing": {
				"send": {
					"property": "EC2InstanceType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe EC 2 Instance Limits"
					]
				}
			}
		},
		{
			"displayName": "Location",
			"name": "Location",
			"type": "string",
			"default": "",
			"description": "The name of a remote location to request instance limits for, in the form of an Amazon Web Services Region code such as <code>us-west-2</code>.",
			"routing": {
				"send": {
					"property": "Location",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe EC 2 Instance Limits"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe EC 2 Instance Limits"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.DescribeFleetAttributes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Attributes"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Attributes"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Attributes"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.DescribeFleetAttributes",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Describe Fleet Attributes",
					"value": "GameLift.DescribeFleetAttributes"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Attributes"
					]
				}
			}
		},
		{
			"displayName": "Fleet Ids",
			"name": "FleetIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of unique fleet identifiers to retrieve attributes for. You can use either the fleet ID or ARN value. To retrieve attributes for all current fleets, do not include this parameter. ",
			"routing": {
				"send": {
					"property": "FleetIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Attributes"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages. This parameter is ignored when the request specifies one or a list of fleet IDs.",
			"routing": {
				"send": {
					"property": "Limit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Attributes"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value. This parameter is ignored when the request specifies one or a list of fleet IDs.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Attributes"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Attributes"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.DescribeFleetCapacity",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Capacity"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Capacity"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Capacity"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.DescribeFleetCapacity",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Describe Fleet Capacity",
					"value": "GameLift.DescribeFleetCapacity"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Capacity"
					]
				}
			}
		},
		{
			"displayName": "Fleet Ids",
			"name": "FleetIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A unique identifier for the fleet to retrieve capacity information for. You can use either the fleet ID or ARN value. Leave this parameter empty to retrieve capacity information for all fleets.",
			"routing": {
				"send": {
					"property": "FleetIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Capacity"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages. This parameter is ignored when the request specifies one or a list of fleet IDs.",
			"routing": {
				"send": {
					"property": "Limit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Capacity"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value. This parameter is ignored when the request specifies one or a list of fleet IDs.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Capacity"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Capacity"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.DescribeFleetEvents",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Events"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Events"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Events"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.DescribeFleetEvents",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Describe Fleet Events",
					"value": "GameLift.DescribeFleetEvents"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Events"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Fleet ID",
			"name": "FleetId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the fleet to get event logs for. You can use either the fleet ID or ARN value.",
			"routing": {
				"send": {
					"property": "FleetId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Events"
					]
				}
			}
		},
		{
			"displayName": "Start Time",
			"name": "StartTime",
			"type": "string",
			"default": "",
			"description": "The earliest date to retrieve event logs for. If no start time is specified, this call returns entries starting from when the fleet was created to the specified end time. Format is a number expressed in Unix time as milliseconds (ex: \"1469498468.057\").",
			"routing": {
				"send": {
					"property": "StartTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Events"
					]
				}
			}
		},
		{
			"displayName": "End Time",
			"name": "EndTime",
			"type": "string",
			"default": "",
			"description": "The most recent date to retrieve event logs for. If no end time is specified, this call returns entries from the specified start time up to the present. Format is a number expressed in Unix time as milliseconds (ex: \"1469498468.057\").",
			"routing": {
				"send": {
					"property": "EndTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Events"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.",
			"routing": {
				"send": {
					"property": "Limit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Events"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Events"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Events"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.DescribeFleetLocationAttributes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Location Attributes"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Location Attributes"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Location Attributes"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.DescribeFleetLocationAttributes",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Describe Fleet Location Attributes",
					"value": "GameLift.DescribeFleetLocationAttributes"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Location Attributes"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Fleet ID",
			"name": "FleetId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the fleet to retrieve remote locations for. You can use either the fleet ID or ARN value.",
			"routing": {
				"send": {
					"property": "FleetId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Location Attributes"
					]
				}
			}
		},
		{
			"displayName": "Locations",
			"name": "Locations",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of fleet locations to retrieve information for. Specify locations in the form of an Amazon Web Services Region code, such as <code>us-west-2</code>.",
			"routing": {
				"send": {
					"property": "Locations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Location Attributes"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages. This limit is not currently enforced.",
			"routing": {
				"send": {
					"property": "Limit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Location Attributes"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Location Attributes"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Location Attributes"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.DescribeFleetLocationCapacity",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Location Capacity"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.DescribeFleetLocationCapacity",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Describe Fleet Location Capacity",
					"value": "GameLift.DescribeFleetLocationCapacity"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Location Capacity"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Fleet ID",
			"name": "FleetId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the fleet to request location capacity for. You can use either the fleet ID or ARN value.",
			"routing": {
				"send": {
					"property": "FleetId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Location Capacity"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Location",
			"name": "Location",
			"type": "string",
			"default": "",
			"description": "The fleet location to retrieve capacity information for. Specify a location in the form of an Amazon Web Services Region code, such as <code>us-west-2</code>.",
			"routing": {
				"send": {
					"property": "Location",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Location Capacity"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Location Capacity"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.DescribeFleetLocationUtilization",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Location Utilization"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.DescribeFleetLocationUtilization",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Describe Fleet Location Utilization",
					"value": "GameLift.DescribeFleetLocationUtilization"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Location Utilization"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Fleet ID",
			"name": "FleetId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the fleet to request location utilization for. You can use either the fleet ID or ARN value.",
			"routing": {
				"send": {
					"property": "FleetId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Location Utilization"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Location",
			"name": "Location",
			"type": "string",
			"default": "",
			"description": "The fleet location to retrieve utilization information for. Specify a location in the form of an Amazon Web Services Region code, such as <code>us-west-2</code>.",
			"routing": {
				"send": {
					"property": "Location",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Location Utilization"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Location Utilization"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.DescribeFleetPortSettings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Port Settings"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.DescribeFleetPortSettings",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Describe Fleet Port Settings",
					"value": "GameLift.DescribeFleetPortSettings"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Port Settings"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Fleet ID",
			"name": "FleetId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the fleet to retrieve port settings for. You can use either the fleet ID or ARN value.",
			"routing": {
				"send": {
					"property": "FleetId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Port Settings"
					]
				}
			}
		},
		{
			"displayName": "Location",
			"name": "Location",
			"type": "string",
			"default": "",
			"description": "A remote location to check for status of port setting updates. Use the Amazon Web Services Region code format, such as <code>us-west-2</code>.",
			"routing": {
				"send": {
					"property": "Location",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Port Settings"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Port Settings"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.DescribeFleetUtilization",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Utilization"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Utilization"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Utilization"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.DescribeFleetUtilization",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Describe Fleet Utilization",
					"value": "GameLift.DescribeFleetUtilization"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Utilization"
					]
				}
			}
		},
		{
			"displayName": "Fleet Ids",
			"name": "FleetIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A unique identifier for the fleet to retrieve utilization data for. You can use either the fleet ID or ARN value. To retrieve attributes for all current fleets, do not include this parameter. ",
			"routing": {
				"send": {
					"property": "FleetIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Utilization"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages. This parameter is ignored when the request specifies one or a list of fleet IDs.",
			"routing": {
				"send": {
					"property": "Limit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Utilization"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value. This parameter is ignored when the request specifies one or a list of fleet IDs.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Utilization"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Fleet Utilization"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.DescribeGameServer",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Game Server"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.DescribeGameServer",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Describe Game Server",
					"value": "GameLift.DescribeGameServer"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Game Server"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Game Server Group Name",
			"name": "GameServerGroupName",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the game server group where the game server is running.",
			"routing": {
				"send": {
					"property": "GameServerGroupName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Game Server"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Game Server ID",
			"name": "GameServerId",
			"type": "string",
			"default": "",
			"description": "A custom string that uniquely identifies the game server information to be retrieved.",
			"routing": {
				"send": {
					"property": "GameServerId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Game Server"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Game Server"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.DescribeGameServerGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Game Server Group"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.DescribeGameServerGroup",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Describe Game Server Group",
					"value": "GameLift.DescribeGameServerGroup"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Game Server Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Game Server Group Name",
			"name": "GameServerGroupName",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the game server group. Use either the name or ARN value.",
			"routing": {
				"send": {
					"property": "GameServerGroupName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Game Server Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Game Server Group"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.DescribeGameServerInstances",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Game Server Instances"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Game Server Instances"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Game Server Instances"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.DescribeGameServerInstances",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Describe Game Server Instances",
					"value": "GameLift.DescribeGameServerInstances"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Game Server Instances"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Game Server Group Name",
			"name": "GameServerGroupName",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the game server group. Use either the name or ARN value.",
			"routing": {
				"send": {
					"property": "GameServerGroupName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Game Server Instances"
					]
				}
			}
		},
		{
			"displayName": "Instance Ids",
			"name": "InstanceIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The Amazon EC2 instance IDs that you want to retrieve status on. Amazon EC2 instance IDs use a 17-character format, for example: <code>i-1234567890abcdef0</code>. To retrieve all instances in the game server group, leave this parameter empty. ",
			"routing": {
				"send": {
					"property": "InstanceIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Game Server Instances"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.",
			"routing": {
				"send": {
					"property": "Limit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Game Server Instances"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Game Server Instances"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Game Server Instances"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.DescribeGameSessionDetails",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Game Session Details"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Game Session Details"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Game Session Details"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.DescribeGameSessionDetails",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Describe Game Session Details",
					"value": "GameLift.DescribeGameSessionDetails"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Game Session Details"
					]
				}
			}
		},
		{
			"displayName": "Fleet ID",
			"name": "FleetId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the fleet to retrieve all game sessions active on the fleet. You can use either the fleet ID or ARN value.",
			"routing": {
				"send": {
					"property": "FleetId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Game Session Details"
					]
				}
			}
		},
		{
			"displayName": "Game Session ID",
			"name": "GameSessionId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the game session to retrieve. ",
			"routing": {
				"send": {
					"property": "GameSessionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Game Session Details"
					]
				}
			}
		},
		{
			"displayName": "Alias ID",
			"name": "AliasId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the alias associated with the fleet to retrieve all game sessions for. You can use either the alias ID or ARN value.",
			"routing": {
				"send": {
					"property": "AliasId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Game Session Details"
					]
				}
			}
		},
		{
			"displayName": "Location",
			"name": "Location",
			"type": "string",
			"default": "",
			"description": "A fleet location to get game session details for. You can specify a fleet's home Region or a remote location. Use the Amazon Web Services Region code format, such as <code>us-west-2</code>. ",
			"routing": {
				"send": {
					"property": "Location",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Game Session Details"
					]
				}
			}
		},
		{
			"displayName": "Status Filter",
			"name": "StatusFilter",
			"type": "string",
			"default": "",
			"description": "Game session status to filter results on. Possible game session statuses include <code>ACTIVE</code>, <code>TERMINATED</code>, <code>ACTIVATING</code> and <code>TERMINATING</code> (the last two are transitory). ",
			"routing": {
				"send": {
					"property": "StatusFilter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Game Session Details"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.",
			"routing": {
				"send": {
					"property": "Limit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Game Session Details"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Game Session Details"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Game Session Details"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.DescribeGameSessionPlacement",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Game Session Placement"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.DescribeGameSessionPlacement",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Describe Game Session Placement",
					"value": "GameLift.DescribeGameSessionPlacement"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Game Session Placement"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Placement ID",
			"name": "PlacementId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for a game session placement to retrieve.",
			"routing": {
				"send": {
					"property": "PlacementId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Game Session Placement"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Game Session Placement"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.DescribeGameSessionQueues",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Game Session Queues"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Game Session Queues"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Game Session Queues"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.DescribeGameSessionQueues",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Describe Game Session Queues",
					"value": "GameLift.DescribeGameSessionQueues"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Game Session Queues"
					]
				}
			}
		},
		{
			"displayName": "Names",
			"name": "Names",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of queue names to retrieve information for. You can use either the queue ID or ARN value. To request settings for all queues, leave this parameter empty. ",
			"routing": {
				"send": {
					"property": "Names",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Game Session Queues"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages. You can request up to 50 results.",
			"routing": {
				"send": {
					"property": "Limit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Game Session Queues"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Game Session Queues"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Game Session Queues"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.DescribeGameSessions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Game Sessions"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Game Sessions"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Game Sessions"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.DescribeGameSessions",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Describe Game Sessions",
					"value": "GameLift.DescribeGameSessions"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Game Sessions"
					]
				}
			}
		},
		{
			"displayName": "Fleet ID",
			"name": "FleetId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the fleet to retrieve game sessions for. You can use either the fleet ID or ARN value. ",
			"routing": {
				"send": {
					"property": "FleetId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Game Sessions"
					]
				}
			}
		},
		{
			"displayName": "Game Session ID",
			"name": "GameSessionId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the game session to retrieve. ",
			"routing": {
				"send": {
					"property": "GameSessionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Game Sessions"
					]
				}
			}
		},
		{
			"displayName": "Alias ID",
			"name": "AliasId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the alias associated with the fleet to retrieve game sessions for. You can use either the alias ID or ARN value.",
			"routing": {
				"send": {
					"property": "AliasId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Game Sessions"
					]
				}
			}
		},
		{
			"displayName": "Location",
			"name": "Location",
			"type": "string",
			"default": "",
			"description": "A fleet location to get game sessions for. You can specify a fleet's home Region or a remote location. Use the Amazon Web Services Region code format, such as <code>us-west-2</code>. ",
			"routing": {
				"send": {
					"property": "Location",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Game Sessions"
					]
				}
			}
		},
		{
			"displayName": "Status Filter",
			"name": "StatusFilter",
			"type": "string",
			"default": "",
			"description": "Game session status to filter results on. You can filter on the following states: <code>ACTIVE</code>, <code>TERMINATED</code>, <code>ACTIVATING</code>, and <code>TERMINATING</code>. The last two are transitory and used for only very brief periods of time. ",
			"routing": {
				"send": {
					"property": "StatusFilter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Game Sessions"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.",
			"routing": {
				"send": {
					"property": "Limit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Game Sessions"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Game Sessions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Game Sessions"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.DescribeInstances",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Instances"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Instances"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Instances"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.DescribeInstances",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Describe Instances",
					"value": "GameLift.DescribeInstances"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Instances"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Fleet ID",
			"name": "FleetId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the fleet to retrieve instance information for. You can use either the fleet ID or ARN value.",
			"routing": {
				"send": {
					"property": "FleetId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Instances"
					]
				}
			}
		},
		{
			"displayName": "Instance ID",
			"name": "InstanceId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for an instance to retrieve. Specify an instance ID or leave blank to retrieve all instances in the fleet.",
			"routing": {
				"send": {
					"property": "InstanceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Instances"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.",
			"routing": {
				"send": {
					"property": "Limit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Instances"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Instances"
					]
				}
			}
		},
		{
			"displayName": "Location",
			"name": "Location",
			"type": "string",
			"default": "",
			"description": "The name of a location to retrieve instance information for, in the form of an Amazon Web Services Region code such as <code>us-west-2</code>. ",
			"routing": {
				"send": {
					"property": "Location",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Instances"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Instances"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.DescribeMatchmaking",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Matchmaking"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.DescribeMatchmaking",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Describe Matchmaking",
					"value": "GameLift.DescribeMatchmaking"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Matchmaking"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Ticket Ids",
			"name": "TicketIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A unique identifier for a matchmaking ticket. You can include up to 10 ID values. ",
			"routing": {
				"send": {
					"property": "TicketIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Matchmaking"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Matchmaking"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.DescribeMatchmakingConfigurations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Matchmaking Configurations"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Matchmaking Configurations"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Matchmaking Configurations"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.DescribeMatchmakingConfigurations",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Describe Matchmaking Configurations",
					"value": "GameLift.DescribeMatchmakingConfigurations"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Matchmaking Configurations"
					]
				}
			}
		},
		{
			"displayName": "Names",
			"name": "Names",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A unique identifier for the matchmaking configuration(s) to retrieve. You can use either the configuration name or ARN value. To request all existing configurations, leave this parameter empty.",
			"routing": {
				"send": {
					"property": "Names",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Matchmaking Configurations"
					]
				}
			}
		},
		{
			"displayName": "Rule Set Name",
			"name": "RuleSetName",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the matchmaking rule set. You can use either the rule set name or ARN value. Use this parameter to retrieve all matchmaking configurations that use this rule set.",
			"routing": {
				"send": {
					"property": "RuleSetName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Matchmaking Configurations"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages. This parameter is limited to 10.",
			"routing": {
				"send": {
					"property": "Limit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Matchmaking Configurations"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Matchmaking Configurations"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Matchmaking Configurations"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.DescribeMatchmakingRuleSets",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Matchmaking Rule Sets"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Matchmaking Rule Sets"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Matchmaking Rule Sets"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.DescribeMatchmakingRuleSets",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Describe Matchmaking Rule Sets",
					"value": "GameLift.DescribeMatchmakingRuleSets"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Matchmaking Rule Sets"
					]
				}
			}
		},
		{
			"displayName": "Names",
			"name": "Names",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of one or more matchmaking rule set names to retrieve details for. (Note: The rule set name is different from the optional \"name\" field in the rule set body.) You can use either the rule set name or ARN value. ",
			"routing": {
				"send": {
					"property": "Names",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Matchmaking Rule Sets"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.",
			"routing": {
				"send": {
					"property": "Limit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Matchmaking Rule Sets"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Matchmaking Rule Sets"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Matchmaking Rule Sets"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.DescribePlayerSessions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Player Sessions"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Player Sessions"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Player Sessions"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.DescribePlayerSessions",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Describe Player Sessions",
					"value": "GameLift.DescribePlayerSessions"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Player Sessions"
					]
				}
			}
		},
		{
			"displayName": "Game Session ID",
			"name": "GameSessionId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the game session to retrieve player sessions for.",
			"routing": {
				"send": {
					"property": "GameSessionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Player Sessions"
					]
				}
			}
		},
		{
			"displayName": "Player ID",
			"name": "PlayerId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for a player to retrieve player sessions for.",
			"routing": {
				"send": {
					"property": "PlayerId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Player Sessions"
					]
				}
			}
		},
		{
			"displayName": "Player Session ID",
			"name": "PlayerSessionId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for a player session to retrieve.",
			"routing": {
				"send": {
					"property": "PlayerSessionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Player Sessions"
					]
				}
			}
		},
		{
			"displayName": "Player Session Status Filter",
			"name": "PlayerSessionStatusFilter",
			"type": "string",
			"default": "",
			"description": "<p>Player session status to filter results on. Note that when a PlayerSessionId or PlayerId is provided in a DescribePlayerSessions request, then the PlayerSessionStatusFilter has no effect on the response.</p> <p>Possible player session statuses include the following:</p> <ul> <li> <p> <b>RESERVED</b> -- The player session request has been received, but the player has not yet connected to the server process and/or been validated. </p> </li> <li> <p> <b>ACTIVE</b> -- The player has been validated by the server process and is currently connected.</p> </li> <li> <p> <b>COMPLETED</b> -- The player connection has been dropped.</p> </li> <li> <p> <b>TIMEDOUT</b> -- A player session request was received, but the player did not connect and/or was not validated within the timeout limit (60 seconds).</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "PlayerSessionStatusFilter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Player Sessions"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages. If a player session ID is specified, this parameter is ignored.",
			"routing": {
				"send": {
					"property": "Limit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Player Sessions"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value. If a player session ID is specified, this parameter is ignored.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Player Sessions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Player Sessions"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.DescribeRuntimeConfiguration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Runtime Configuration"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.DescribeRuntimeConfiguration",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Describe Runtime Configuration",
					"value": "GameLift.DescribeRuntimeConfiguration"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Runtime Configuration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Fleet ID",
			"name": "FleetId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the fleet to get the runtime configuration for. You can use either the fleet ID or ARN value.",
			"routing": {
				"send": {
					"property": "FleetId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Runtime Configuration"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Runtime Configuration"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.DescribeScalingPolicies",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Scaling Policies"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Scaling Policies"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Scaling Policies"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.DescribeScalingPolicies",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Describe Scaling Policies",
					"value": "GameLift.DescribeScalingPolicies"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Scaling Policies"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Fleet ID",
			"name": "FleetId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the fleet for which to retrieve scaling policies. You can use either the fleet ID or ARN value.",
			"routing": {
				"send": {
					"property": "FleetId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Scaling Policies"
					]
				}
			}
		},
		{
			"displayName": "Status Filter",
			"name": "StatusFilter",
			"type": "options",
			"default": "ACTIVE",
			"description": "<p>Scaling policy status to filter results on. A scaling policy is only in force when in an <code>ACTIVE</code> status.</p> <ul> <li> <p> <b>ACTIVE</b> -- The scaling policy is currently in force.</p> </li> <li> <p> <b>UPDATEREQUESTED</b> -- A request to update the scaling policy has been received.</p> </li> <li> <p> <b>UPDATING</b> -- A change is being made to the scaling policy.</p> </li> <li> <p> <b>DELETEREQUESTED</b> -- A request to delete the scaling policy has been received.</p> </li> <li> <p> <b>DELETING</b> -- The scaling policy is being deleted.</p> </li> <li> <p> <b>DELETED</b> -- The scaling policy has been deleted.</p> </li> <li> <p> <b>ERROR</b> -- An error occurred in creating the policy. It should be removed and recreated.</p> </li> </ul>",
			"options": [
				{
					"name": "ACTIVE",
					"value": "ACTIVE"
				},
				{
					"name": "UPDATE REQUESTED",
					"value": "UPDATE_REQUESTED"
				},
				{
					"name": "UPDATING",
					"value": "UPDATING"
				},
				{
					"name": "DELETE REQUESTED",
					"value": "DELETE_REQUESTED"
				},
				{
					"name": "DELETING",
					"value": "DELETING"
				},
				{
					"name": "DELETED",
					"value": "DELETED"
				},
				{
					"name": "ERROR",
					"value": "ERROR"
				}
			],
			"routing": {
				"send": {
					"property": "StatusFilter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Scaling Policies"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.",
			"routing": {
				"send": {
					"property": "Limit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Scaling Policies"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Scaling Policies"
					]
				}
			}
		},
		{
			"displayName": "Location",
			"name": "Location",
			"type": "string",
			"default": "",
			"description": " The fleet location. If you don't specify this value, the response contains the scaling policies of every location in the fleet. ",
			"routing": {
				"send": {
					"property": "Location",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Scaling Policies"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Scaling Policies"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.DescribeScript",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Script"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.DescribeScript",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Describe Script",
					"value": "GameLift.DescribeScript"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Script"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Script ID",
			"name": "ScriptId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the Realtime script to retrieve properties for. You can use either the script ID or ARN value.",
			"routing": {
				"send": {
					"property": "ScriptId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Script"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Script"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.DescribeVpcPeeringAuthorizations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Vpc Peering Authorizations"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.DescribeVpcPeeringAuthorizations",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Describe Vpc Peering Authorizations",
					"value": "GameLift.DescribeVpcPeeringAuthorizations"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Vpc Peering Authorizations"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Vpc Peering Authorizations"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.DescribeVpcPeeringConnections",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Vpc Peering Connections"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.DescribeVpcPeeringConnections",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Describe Vpc Peering Connections",
					"value": "GameLift.DescribeVpcPeeringConnections"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Vpc Peering Connections"
					]
				}
			}
		},
		{
			"displayName": "Fleet ID",
			"name": "FleetId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the fleet. You can use either the fleet ID or ARN value.",
			"routing": {
				"send": {
					"property": "FleetId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Vpc Peering Connections"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Vpc Peering Connections"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.GetComputeAccess",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Compute Access"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.GetComputeAccess",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Get Compute Access",
					"value": "GameLift.GetComputeAccess"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Compute Access"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Fleet ID",
			"name": "FleetId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the fleet that the compute resource is registered to.",
			"routing": {
				"send": {
					"property": "FleetId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Compute Access"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Compute Name",
			"name": "ComputeName",
			"type": "string",
			"default": "",
			"description": "The name of the compute resource you are requesting credentials for.",
			"routing": {
				"send": {
					"property": "ComputeName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Compute Access"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Compute Access"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.GetComputeAuthToken",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Compute Auth Token"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.GetComputeAuthToken",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Get Compute Auth Token",
					"value": "GameLift.GetComputeAuthToken"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Compute Auth Token"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Fleet ID",
			"name": "FleetId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the fleet that the compute is registered to.",
			"routing": {
				"send": {
					"property": "FleetId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Compute Auth Token"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Compute Name",
			"name": "ComputeName",
			"type": "string",
			"default": "",
			"description": "The name of the compute resource you are requesting the authentication token for.",
			"routing": {
				"send": {
					"property": "ComputeName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Compute Auth Token"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Compute Auth Token"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.GetGameSessionLogUrl",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Game Session Log URL"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.GetGameSessionLogUrl",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Get Game Session Log URL",
					"value": "GameLift.GetGameSessionLogUrl"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Game Session Log URL"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Game Session ID",
			"name": "GameSessionId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the game session to get logs for. ",
			"routing": {
				"send": {
					"property": "GameSessionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Game Session Log URL"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Game Session Log URL"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.GetInstanceAccess",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Instance Access"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.GetInstanceAccess",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Get Instance Access",
					"value": "GameLift.GetInstanceAccess"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Instance Access"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Fleet ID",
			"name": "FleetId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the fleet that contains the instance you want access to. You can use either the fleet ID or ARN value. The fleet can be in any of the following statuses: <code>ACTIVATING</code>, <code>ACTIVE</code>, or <code>ERROR</code>. Fleets with an <code>ERROR</code> status may be accessible for a short time before they are deleted.",
			"routing": {
				"send": {
					"property": "FleetId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Instance Access"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Instance ID",
			"name": "InstanceId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the instance you want to get access to. You can access an instance in any status.",
			"routing": {
				"send": {
					"property": "InstanceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Instance Access"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Instance Access"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.ListAliases",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Aliases"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Aliases"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Aliases"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.ListAliases",
			"type": "options",
			"options": [
				{
					"name": "Game Lift List Aliases",
					"value": "GameLift.ListAliases"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Aliases"
					]
				}
			}
		},
		{
			"displayName": "Routing Strategy Type",
			"name": "RoutingStrategyType",
			"type": "options",
			"default": "SIMPLE",
			"description": "<p>The routing type to filter results on. Use this parameter to retrieve only aliases with a certain routing type. To retrieve all aliases, leave this parameter empty.</p> <p>Possible routing types include the following:</p> <ul> <li> <p> <b>SIMPLE</b> -- The alias resolves to one specific fleet. Use this type when routing to active fleets.</p> </li> <li> <p> <b>TERMINAL</b> -- The alias does not resolve to a fleet but instead can be used to display a message to the user. A terminal alias throws a TerminalRoutingStrategyException with the <a href=\"https://docs.aws.amazon.com/gamelift/latest/apireference/API_RoutingStrategy.html\">RoutingStrategy</a> message embedded.</p> </li> </ul>",
			"options": [
				{
					"name": "SIMPLE",
					"value": "SIMPLE"
				},
				{
					"name": "TERMINAL",
					"value": "TERMINAL"
				}
			],
			"routing": {
				"send": {
					"property": "RoutingStrategyType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Aliases"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "A descriptive label that is associated with an alias. Alias names do not need to be unique.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Aliases"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.",
			"routing": {
				"send": {
					"property": "Limit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Aliases"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Aliases"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Aliases"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.ListBuilds",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Builds"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Builds"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Builds"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.ListBuilds",
			"type": "options",
			"options": [
				{
					"name": "Game Lift List Builds",
					"value": "GameLift.ListBuilds"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Builds"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "Status",
			"type": "options",
			"default": "INITIALIZED",
			"description": "<p>Build status to filter results by. To retrieve all builds, leave this parameter empty.</p> <p>Possible build statuses include the following:</p> <ul> <li> <p> <b>INITIALIZED</b> -- A new build has been defined, but no files have been uploaded. You cannot create fleets for builds that are in this status. When a build is successfully created, the build status is set to this value. </p> </li> <li> <p> <b>READY</b> -- The game build has been successfully uploaded. You can now create new fleets for this build.</p> </li> <li> <p> <b>FAILED</b> -- The game build upload failed. You cannot create new fleets for this build. </p> </li> </ul>",
			"options": [
				{
					"name": "INITIALIZED",
					"value": "INITIALIZED"
				},
				{
					"name": "READY",
					"value": "READY"
				},
				{
					"name": "FAILED",
					"value": "FAILED"
				}
			],
			"routing": {
				"send": {
					"property": "Status",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Builds"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.",
			"routing": {
				"send": {
					"property": "Limit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Builds"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, don't specify a value.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Builds"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Builds"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.ListCompute",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Compute"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Compute"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Compute"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.ListCompute",
			"type": "options",
			"options": [
				{
					"name": "Game Lift List Compute",
					"value": "GameLift.ListCompute"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Compute"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Fleet ID",
			"name": "FleetId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the fleet the compute resources are registered to.",
			"routing": {
				"send": {
					"property": "FleetId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Compute"
					]
				}
			}
		},
		{
			"displayName": "Location",
			"name": "Location",
			"type": "string",
			"default": "",
			"description": "The name of the custom location that the compute resources are assigned to.",
			"routing": {
				"send": {
					"property": "Location",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Compute"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.",
			"routing": {
				"send": {
					"property": "Limit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Compute"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Compute"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Compute"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.ListFleets",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Fleets"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Fleets"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Fleets"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.ListFleets",
			"type": "options",
			"options": [
				{
					"name": "Game Lift List Fleets",
					"value": "GameLift.ListFleets"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Fleets"
					]
				}
			}
		},
		{
			"displayName": "Build ID",
			"name": "BuildId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the build to request fleets for. Use this parameter to return only fleets using a specified build. Use either the build ID or ARN value.",
			"routing": {
				"send": {
					"property": "BuildId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Fleets"
					]
				}
			}
		},
		{
			"displayName": "Script ID",
			"name": "ScriptId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the Realtime script to request fleets for. Use this parameter to return only fleets using a specified script. Use either the script ID or ARN value.",
			"routing": {
				"send": {
					"property": "ScriptId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Fleets"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.",
			"routing": {
				"send": {
					"property": "Limit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Fleets"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Fleets"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Fleets"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.ListGameServerGroups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Game Server Groups"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Game Server Groups"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Game Server Groups"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.ListGameServerGroups",
			"type": "options",
			"options": [
				{
					"name": "Game Lift List Game Server Groups",
					"value": "GameLift.ListGameServerGroups"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Game Server Groups"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"type": "number",
			"default": 0,
			"description": "The game server groups' limit.",
			"routing": {
				"send": {
					"property": "Limit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Game Server Groups"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "Specify the pagination token from a previous request to retrieve the next page of results.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Game Server Groups"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Game Server Groups"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.ListGameServers",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Game Servers"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Game Servers"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Game Servers"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.ListGameServers",
			"type": "options",
			"options": [
				{
					"name": "Game Lift List Game Servers",
					"value": "GameLift.ListGameServers"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Game Servers"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Game Server Group Name",
			"name": "GameServerGroupName",
			"type": "string",
			"default": "",
			"description": "An identifier for the game server group to retrieve a list of game servers from. Use either the name or ARN value.",
			"routing": {
				"send": {
					"property": "GameServerGroupName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Game Servers"
					]
				}
			}
		},
		{
			"displayName": "Sort Order",
			"name": "SortOrder",
			"type": "options",
			"default": "ASCENDING",
			"description": "Indicates how to sort the returned data based on game server registration timestamp. Use <code>ASCENDING</code> to retrieve oldest game servers first, or use <code>DESCENDING</code> to retrieve newest game servers first. If this parameter is left empty, game servers are returned in no particular order.",
			"options": [
				{
					"name": "ASCENDING",
					"value": "ASCENDING"
				},
				{
					"name": "DESCENDING",
					"value": "DESCENDING"
				}
			],
			"routing": {
				"send": {
					"property": "SortOrder",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Game Servers"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.",
			"routing": {
				"send": {
					"property": "Limit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Game Servers"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Game Servers"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Game Servers"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.ListLocations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Locations"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Locations"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Locations"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.ListLocations",
			"type": "options",
			"options": [
				{
					"name": "Game Lift List Locations",
					"value": "GameLift.ListLocations"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Locations"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "Filters",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Filters the list for <code>AWS</code> or <code>CUSTOM</code> locations.",
			"routing": {
				"send": {
					"property": "Filters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Locations"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.",
			"routing": {
				"send": {
					"property": "Limit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Locations"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Locations"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Locations"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.ListScripts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Scripts"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Scripts"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Scripts"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.ListScripts",
			"type": "options",
			"options": [
				{
					"name": "Game Lift List Scripts",
					"value": "GameLift.ListScripts"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Scripts"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.",
			"routing": {
				"send": {
					"property": "Limit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Scripts"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, don't specify a value.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Scripts"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Scripts"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.ListTagsForResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.ListTagsForResource",
			"type": "options",
			"options": [
				{
					"name": "Game Lift List Tags For Resource",
					"value": "GameLift.ListTagsForResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource ARN",
			"name": "ResourceARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (<a href=\"https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html\">ARN</a>) that uniquely identifies the Amazon GameLift resource that you want to retrieve tags for. Amazon GameLift includes resource ARNs in the data object for the resource. You can retrieve the ARN by calling a <code>List</code> or <code>Describe</code> operation for the resource type. ",
			"routing": {
				"send": {
					"property": "ResourceARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.PutScalingPolicy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Scaling Policy"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.PutScalingPolicy",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Put Scaling Policy",
					"value": "GameLift.PutScalingPolicy"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Scaling Policy"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "A descriptive label that is associated with a fleet's scaling policy. Policy names do not need to be unique. A fleet can have only one scaling policy with the same name.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Scaling Policy"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Fleet ID",
			"name": "FleetId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the fleet to apply this policy to. You can use either the fleet ID or ARN value. The fleet cannot be in any of the following statuses: ERROR or DELETING.",
			"routing": {
				"send": {
					"property": "FleetId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Scaling Policy"
					]
				}
			}
		},
		{
			"displayName": "Scaling Adjustment",
			"name": "ScalingAdjustment",
			"type": "number",
			"default": 0,
			"description": "Amount of adjustment to make, based on the scaling adjustment type.",
			"routing": {
				"send": {
					"property": "ScalingAdjustment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Scaling Policy"
					]
				}
			}
		},
		{
			"displayName": "Scaling Adjustment Type",
			"name": "ScalingAdjustmentType",
			"type": "options",
			"default": "ChangeInCapacity",
			"description": "<p>The type of adjustment to make to a fleet's instance count:</p> <ul> <li> <p> <b>ChangeInCapacity</b> -- add (or subtract) the scaling adjustment value from the current instance count. Positive values scale up while negative values scale down.</p> </li> <li> <p> <b>ExactCapacity</b> -- set the instance count to the scaling adjustment value.</p> </li> <li> <p> <b>PercentChangeInCapacity</b> -- increase or reduce the current instance count by the scaling adjustment, read as a percentage. Positive values scale up while negative values scale down; for example, a value of \"-10\" scales the fleet down by 10%.</p> </li> </ul>",
			"options": [
				{
					"name": "Change In Capacity",
					"value": "ChangeInCapacity"
				},
				{
					"name": "Exact Capacity",
					"value": "ExactCapacity"
				},
				{
					"name": "Percent Change In Capacity",
					"value": "PercentChangeInCapacity"
				}
			],
			"routing": {
				"send": {
					"property": "ScalingAdjustmentType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Scaling Policy"
					]
				}
			}
		},
		{
			"displayName": "Threshold",
			"name": "Threshold",
			"type": "number",
			"default": 0,
			"description": "Metric value used to trigger a scaling event.",
			"routing": {
				"send": {
					"property": "Threshold",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Scaling Policy"
					]
				}
			}
		},
		{
			"displayName": "Comparison Operator",
			"name": "ComparisonOperator",
			"type": "options",
			"default": "GreaterThanOrEqualToThreshold",
			"description": "Comparison operator to use when measuring the metric against the threshold value.",
			"options": [
				{
					"name": "Greater Than Or Equal To Threshold",
					"value": "GreaterThanOrEqualToThreshold"
				},
				{
					"name": "Greater Than Threshold",
					"value": "GreaterThanThreshold"
				},
				{
					"name": "Less Than Threshold",
					"value": "LessThanThreshold"
				},
				{
					"name": "Less Than Or Equal To Threshold",
					"value": "LessThanOrEqualToThreshold"
				}
			],
			"routing": {
				"send": {
					"property": "ComparisonOperator",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Scaling Policy"
					]
				}
			}
		},
		{
			"displayName": "Evaluation Periods",
			"name": "EvaluationPeriods",
			"type": "number",
			"default": 0,
			"description": "Length of time (in minutes) the metric must be at or beyond the threshold before a scaling event is triggered.",
			"routing": {
				"send": {
					"property": "EvaluationPeriods",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Scaling Policy"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Metric Name",
			"name": "MetricName",
			"type": "options",
			"default": "ActivatingGameSessions",
			"description": "<p>Name of the Amazon GameLift-defined metric that is used to trigger a scaling adjustment. For detailed descriptions of fleet metrics, see <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/monitoring-cloudwatch.html\">Monitor Amazon GameLift with Amazon CloudWatch</a>. </p> <ul> <li> <p> <b>ActivatingGameSessions</b> -- Game sessions in the process of being created.</p> </li> <li> <p> <b>ActiveGameSessions</b> -- Game sessions that are currently running.</p> </li> <li> <p> <b>ActiveInstances</b> -- Fleet instances that are currently running at least one game session.</p> </li> <li> <p> <b>AvailableGameSessions</b> -- Additional game sessions that fleet could host simultaneously, given current capacity.</p> </li> <li> <p> <b>AvailablePlayerSessions</b> -- Empty player slots in currently active game sessions. This includes game sessions that are not currently accepting players. Reserved player slots are not included.</p> </li> <li> <p> <b>CurrentPlayerSessions</b> -- Player slots in active game sessions that are being used by a player or are reserved for a player. </p> </li> <li> <p> <b>IdleInstances</b> -- Active instances that are currently hosting zero game sessions. </p> </li> <li> <p> <b>PercentAvailableGameSessions</b> -- Unused percentage of the total number of game sessions that a fleet could host simultaneously, given current capacity. Use this metric for a target-based scaling policy.</p> </li> <li> <p> <b>PercentIdleInstances</b> -- Percentage of the total number of active instances that are hosting zero game sessions.</p> </li> <li> <p> <b>QueueDepth</b> -- Pending game session placement requests, in any queue, where the current fleet is the top-priority destination.</p> </li> <li> <p> <b>WaitTime</b> -- Current wait time for pending game session placement requests, in any queue, where the current fleet is the top-priority destination. </p> </li> </ul>",
			"options": [
				{
					"name": "Activating Game Sessions",
					"value": "ActivatingGameSessions"
				},
				{
					"name": "Active Game Sessions",
					"value": "ActiveGameSessions"
				},
				{
					"name": "Active Instances",
					"value": "ActiveInstances"
				},
				{
					"name": "Available Game Sessions",
					"value": "AvailableGameSessions"
				},
				{
					"name": "Available Player Sessions",
					"value": "AvailablePlayerSessions"
				},
				{
					"name": "Current Player Sessions",
					"value": "CurrentPlayerSessions"
				},
				{
					"name": "Idle Instances",
					"value": "IdleInstances"
				},
				{
					"name": "Percent Available Game Sessions",
					"value": "PercentAvailableGameSessions"
				},
				{
					"name": "Percent Idle Instances",
					"value": "PercentIdleInstances"
				},
				{
					"name": "Queue Depth",
					"value": "QueueDepth"
				},
				{
					"name": "Wait Time",
					"value": "WaitTime"
				},
				{
					"name": "Concurrent Activatable Game Sessions",
					"value": "ConcurrentActivatableGameSessions"
				}
			],
			"routing": {
				"send": {
					"property": "MetricName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Scaling Policy"
					]
				}
			}
		},
		{
			"displayName": "Policy Type",
			"name": "PolicyType",
			"type": "options",
			"default": "RuleBased",
			"description": "The type of scaling policy to create. For a target-based policy, set the parameter <i>MetricName</i> to 'PercentAvailableGameSessions' and specify a <i>TargetConfiguration</i>. For a rule-based policy set the following parameters: <i>MetricName</i>, <i>ComparisonOperator</i>, <i>Threshold</i>, <i>EvaluationPeriods</i>, <i>ScalingAdjustmentType</i>, and <i>ScalingAdjustment</i>.",
			"options": [
				{
					"name": "Rule Based",
					"value": "RuleBased"
				},
				{
					"name": "Target Based",
					"value": "TargetBased"
				}
			],
			"routing": {
				"send": {
					"property": "PolicyType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Scaling Policy"
					]
				}
			}
		},
		{
			"displayName": "Target Configuration",
			"name": "TargetConfiguration",
			"type": "json",
			"default": "{}",
			"description": "An object that contains settings for a target-based scaling policy.",
			"routing": {
				"send": {
					"property": "TargetConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Scaling Policy"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Scaling Policy"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.RegisterCompute",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Register Compute"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.RegisterCompute",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Register Compute",
					"value": "GameLift.RegisterCompute"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Register Compute"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Fleet ID",
			"name": "FleetId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the fleet to register the compute to. You can use either the fleet ID or ARN value.",
			"routing": {
				"send": {
					"property": "FleetId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Register Compute"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Compute Name",
			"name": "ComputeName",
			"type": "string",
			"default": "",
			"description": "A descriptive label that is associated with the compute resource registered to your fleet.",
			"routing": {
				"send": {
					"property": "ComputeName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Register Compute"
					]
				}
			}
		},
		{
			"displayName": "Certificate Path",
			"name": "CertificatePath",
			"type": "string",
			"default": "",
			"description": "The path to the TLS certificate on your compute resource. The path and certificate are not validated by Amazon GameLift.",
			"routing": {
				"send": {
					"property": "CertificatePath",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Register Compute"
					]
				}
			}
		},
		{
			"displayName": "DNS Name",
			"name": "DnsName",
			"type": "string",
			"default": "",
			"description": "The DNS name of the compute resource. Amazon GameLift requires the DNS name or IP address to manage your compute resource.",
			"routing": {
				"send": {
					"property": "DnsName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Register Compute"
					]
				}
			}
		},
		{
			"displayName": "Ip Address",
			"name": "IpAddress",
			"type": "string",
			"default": "",
			"description": "The IP address of the compute resource. Amazon GameLift requires the DNS name or IP address to manage your compute resource.",
			"routing": {
				"send": {
					"property": "IpAddress",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Register Compute"
					]
				}
			}
		},
		{
			"displayName": "Location",
			"name": "Location",
			"type": "string",
			"default": "",
			"description": "The name of the custom location you added to the fleet you are registering this compute resource to.",
			"routing": {
				"send": {
					"property": "Location",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Register Compute"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Register Compute"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.RegisterGameServer",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Register Game Server"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.RegisterGameServer",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Register Game Server",
					"value": "GameLift.RegisterGameServer"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Register Game Server"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Game Server Group Name",
			"name": "GameServerGroupName",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the game server group where the game server is running.",
			"routing": {
				"send": {
					"property": "GameServerGroupName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Register Game Server"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Game Server ID",
			"name": "GameServerId",
			"type": "string",
			"default": "",
			"description": "A custom string that uniquely identifies the game server to register. Game server IDs are developer-defined and must be unique across all game server groups in your Amazon Web Services account.",
			"routing": {
				"send": {
					"property": "GameServerId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Register Game Server"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Instance ID",
			"name": "InstanceId",
			"type": "string",
			"default": "",
			"description": "The unique identifier for the instance where the game server is running. This ID is available in the instance metadata. EC2 instance IDs use a 17-character format, for example: <code>i-1234567890abcdef0</code>.",
			"routing": {
				"send": {
					"property": "InstanceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Register Game Server"
					]
				}
			}
		},
		{
			"displayName": "Connection Info",
			"name": "ConnectionInfo",
			"type": "string",
			"default": "",
			"description": "Information that is needed to make inbound client connections to the game server. This might include the IP address and port, DNS name, and other information.",
			"routing": {
				"send": {
					"property": "ConnectionInfo",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Register Game Server"
					]
				}
			}
		},
		{
			"displayName": "Game Server Data",
			"name": "GameServerData",
			"type": "string",
			"default": "",
			"description": "A set of custom game server properties, formatted as a single string value. This data is passed to a game client or service when it requests information on game servers. ",
			"routing": {
				"send": {
					"property": "GameServerData",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Register Game Server"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Register Game Server"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.RequestUploadCredentials",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Request Upload Credentials"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.RequestUploadCredentials",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Request Upload Credentials",
					"value": "GameLift.RequestUploadCredentials"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Request Upload Credentials"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Build ID",
			"name": "BuildId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the build to get credentials for. You can use either the build ID or ARN value. ",
			"routing": {
				"send": {
					"property": "BuildId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Request Upload Credentials"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Request Upload Credentials"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.ResolveAlias",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Resolve Alias"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.ResolveAlias",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Resolve Alias",
					"value": "GameLift.ResolveAlias"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Resolve Alias"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Alias ID",
			"name": "AliasId",
			"type": "string",
			"default": "",
			"description": "The unique identifier of the alias that you want to retrieve a fleet ID for. You can use either the alias ID or ARN value.",
			"routing": {
				"send": {
					"property": "AliasId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Resolve Alias"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Resolve Alias"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.ResumeGameServerGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Resume Game Server Group"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.ResumeGameServerGroup",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Resume Game Server Group",
					"value": "GameLift.ResumeGameServerGroup"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Resume Game Server Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Game Server Group Name",
			"name": "GameServerGroupName",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the game server group. Use either the name or ARN value.",
			"routing": {
				"send": {
					"property": "GameServerGroupName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Resume Game Server Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resume Actions",
			"name": "ResumeActions",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The activity to resume for this game server group.",
			"routing": {
				"send": {
					"property": "ResumeActions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Resume Game Server Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Resume Game Server Group"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.SearchGameSessions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Game Sessions"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Game Sessions"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Game Sessions"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.SearchGameSessions",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Search Game Sessions",
					"value": "GameLift.SearchGameSessions"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Game Sessions"
					]
				}
			}
		},
		{
			"displayName": "Fleet ID",
			"name": "FleetId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the fleet to search for active game sessions. You can use either the fleet ID or ARN value. Each request must reference either a fleet ID or alias ID, but not both.",
			"routing": {
				"send": {
					"property": "FleetId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Game Sessions"
					]
				}
			}
		},
		{
			"displayName": "Alias ID",
			"name": "AliasId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the alias associated with the fleet to search for active game sessions. You can use either the alias ID or ARN value. Each request must reference either a fleet ID or alias ID, but not both.",
			"routing": {
				"send": {
					"property": "AliasId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Game Sessions"
					]
				}
			}
		},
		{
			"displayName": "Location",
			"name": "Location",
			"type": "string",
			"default": "",
			"description": "A fleet location to search for game sessions. You can specify a fleet's home Region or a remote location. Use the Amazon Web Services Region code format, such as <code>us-west-2</code>. ",
			"routing": {
				"send": {
					"property": "Location",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Game Sessions"
					]
				}
			}
		},
		{
			"displayName": "Filter Expression",
			"name": "FilterExpression",
			"type": "string",
			"default": "",
			"description": "<p>String containing the search criteria for the session search. If no filter expression is included, the request returns results for all game sessions in the fleet that are in <code>ACTIVE</code> status.</p> <p>A filter expression can contain one or multiple conditions. Each condition consists of the following:</p> <ul> <li> <p> <b>Operand</b> -- Name of a game session attribute. Valid values are <code>gameSessionName</code>, <code>gameSessionId</code>, <code>gameSessionProperties</code>, <code>maximumSessions</code>, <code>creationTimeMillis</code>, <code>playerSessionCount</code>, <code>hasAvailablePlayerSessions</code>.</p> </li> <li> <p> <b>Comparator</b> -- Valid comparators are: <code>=</code>, <code>&lt;&gt;</code>, <code>&lt;</code>, <code>&gt;</code>, <code>&lt;=</code>, <code>&gt;=</code>. </p> </li> <li> <p> <b>Value</b> -- Value to be searched for. Values may be numbers, boolean values (true/false) or strings depending on the operand. String values are case sensitive and must be enclosed in single quotes. Special characters must be escaped. Boolean and string values can only be used with the comparators <code>=</code> and <code>&lt;&gt;</code>. For example, the following filter expression searches on <code>gameSessionName</code>: \"<code>FilterExpression\": \"gameSessionName = 'Matt\\\\'s Awesome Game 1'\"</code>. </p> </li> </ul> <p>To chain multiple conditions in a single expression, use the logical keywords <code>AND</code>, <code>OR</code>, and <code>NOT</code> and parentheses as needed. For example: <code>x AND y AND NOT z</code>, <code>NOT (x OR y)</code>.</p> <p>Session search evaluates conditions from left to right using the following precedence rules:</p> <ol> <li> <p> <code>=</code>, <code>&lt;&gt;</code>, <code>&lt;</code>, <code>&gt;</code>, <code>&lt;=</code>, <code>&gt;=</code> </p> </li> <li> <p>Parentheses</p> </li> <li> <p>NOT</p> </li> <li> <p>AND</p> </li> <li> <p>OR</p> </li> </ol> <p>For example, this filter expression retrieves game sessions hosting at least ten players that have an open player slot: <code>\"maximumSessions&gt;=10 AND hasAvailablePlayerSessions=true\"</code>. </p>",
			"routing": {
				"send": {
					"property": "FilterExpression",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Game Sessions"
					]
				}
			}
		},
		{
			"displayName": "Sort Expression",
			"name": "SortExpression",
			"type": "string",
			"default": "",
			"description": "<p>Instructions on how to sort the search results. If no sort expression is included, the request returns results in random order. A sort expression consists of the following elements:</p> <ul> <li> <p> <b>Operand</b> -- Name of a game session attribute. Valid values are <code>gameSessionName</code>, <code>gameSessionId</code>, <code>gameSessionProperties</code>, <code>maximumSessions</code>, <code>creationTimeMillis</code>, <code>playerSessionCount</code>, <code>hasAvailablePlayerSessions</code>.</p> </li> <li> <p> <b>Order</b> -- Valid sort orders are <code>ASC</code> (ascending) and <code>DESC</code> (descending).</p> </li> </ul> <p>For example, this sort expression returns the oldest active sessions first: <code>\"SortExpression\": \"creationTimeMillis ASC\"</code>. Results with a null value for the sort operand are returned at the end of the list.</p>",
			"routing": {
				"send": {
					"property": "SortExpression",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Game Sessions"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages. The maximum number of results returned is 20, even if this value is not set or is set higher than 20. ",
			"routing": {
				"send": {
					"property": "Limit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Game Sessions"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Game Sessions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Game Sessions"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.StartFleetActions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Fleet Actions"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.StartFleetActions",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Start Fleet Actions",
					"value": "GameLift.StartFleetActions"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Fleet Actions"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Fleet ID",
			"name": "FleetId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the fleet to restart actions on. You can use either the fleet ID or ARN value.",
			"routing": {
				"send": {
					"property": "FleetId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Fleet Actions"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Actions",
			"name": "Actions",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "List of actions to restart on the fleet.",
			"routing": {
				"send": {
					"property": "Actions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Fleet Actions"
					]
				}
			}
		},
		{
			"displayName": "Location",
			"name": "Location",
			"type": "string",
			"default": "",
			"description": "The fleet location to restart fleet actions for. Specify a location in the form of an Amazon Web Services Region code, such as <code>us-west-2</code>.",
			"routing": {
				"send": {
					"property": "Location",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Fleet Actions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Fleet Actions"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.StartGameSessionPlacement",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Game Session Placement"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.StartGameSessionPlacement",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Start Game Session Placement",
					"value": "GameLift.StartGameSessionPlacement"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Game Session Placement"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Placement ID",
			"name": "PlacementId",
			"type": "string",
			"default": "",
			"description": "A unique identifier to assign to the new game session placement. This value is developer-defined. The value must be unique across all Regions and cannot be reused.",
			"routing": {
				"send": {
					"property": "PlacementId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Game Session Placement"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Game Session Queue Name",
			"name": "GameSessionQueueName",
			"type": "string",
			"default": "",
			"description": "Name of the queue to use to place the new game session. You can use either the queue name or ARN value. ",
			"routing": {
				"send": {
					"property": "GameSessionQueueName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Game Session Placement"
					]
				}
			}
		},
		{
			"displayName": "Game Properties",
			"name": "GameProperties",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "A set of custom properties for a game session, formatted as key:value pairs. These properties are passed to a game server process with a request to start a new game session (see <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-startsession\">Start a Game Session</a>).",
			"routing": {
				"send": {
					"property": "GameProperties",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Game Session Placement"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Maximum Player Session Count",
			"name": "MaximumPlayerSessionCount",
			"type": "number",
			"default": 0,
			"description": "The maximum number of players that can be connected simultaneously to the game session.",
			"routing": {
				"send": {
					"property": "MaximumPlayerSessionCount",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Game Session Placement"
					]
				}
			}
		},
		{
			"displayName": "Game Session Name",
			"name": "GameSessionName",
			"type": "string",
			"default": "",
			"description": "A descriptive label that is associated with a game session. Session names do not need to be unique.",
			"routing": {
				"send": {
					"property": "GameSessionName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Game Session Placement"
					]
				}
			}
		},
		{
			"displayName": "Player Latencies",
			"name": "PlayerLatencies",
			"type": "json",
			"default": "[\n  {\n    \"RegionIdentifier\": {},\n    \"LatencyInMilliseconds\": {}\n  }\n]",
			"description": "A set of values, expressed in milliseconds, that indicates the amount of latency that a player experiences when connected to Amazon Web Services Regions. This information is used to try to place the new game session where it can offer the best possible gameplay experience for the players. ",
			"routing": {
				"send": {
					"property": "PlayerLatencies",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Game Session Placement"
					]
				}
			}
		},
		{
			"displayName": "Desired Player Sessions",
			"name": "DesiredPlayerSessions",
			"type": "json",
			"default": "[\n  {\n    \"PlayerData\": {}\n  }\n]",
			"description": "Set of information on each player to create a player session for.",
			"routing": {
				"send": {
					"property": "DesiredPlayerSessions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Game Session Placement"
					]
				}
			}
		},
		{
			"displayName": "Game Session Data",
			"name": "GameSessionData",
			"type": "string",
			"default": "",
			"description": "A set of custom game session properties, formatted as a single string value. This data is passed to a game server process in the <code>GameSession</code> object with a request to start a new game session (see <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-startsession\">Start a Game Session</a>).",
			"routing": {
				"send": {
					"property": "GameSessionData",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Game Session Placement"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Game Session Placement"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.StartMatchBackfill",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Match Backfill"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.StartMatchBackfill",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Start Match Backfill",
					"value": "GameLift.StartMatchBackfill"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Match Backfill"
					]
				}
			}
		},
		{
			"displayName": "Ticket ID",
			"name": "TicketId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for a matchmaking ticket. If no ticket ID is specified here, Amazon GameLift will generate one in the form of a UUID. Use this identifier to track the match backfill ticket status and retrieve match results.",
			"routing": {
				"send": {
					"property": "TicketId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Match Backfill"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Configuration Name",
			"name": "ConfigurationName",
			"type": "string",
			"default": "",
			"description": "Name of the matchmaker to use for this request. You can use either the configuration name or ARN value. The ARN of the matchmaker that was used with the original game session is listed in the <code>GameSession</code> object, <code>MatchmakerData</code> property.",
			"routing": {
				"send": {
					"property": "ConfigurationName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Match Backfill"
					]
				}
			}
		},
		{
			"displayName": "Game Session Arn",
			"name": "GameSessionArn",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the game session. Use the game session ID. When using FlexMatch as a standalone matchmaking solution, this parameter is not needed. ",
			"routing": {
				"send": {
					"property": "GameSessionArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Match Backfill"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Players",
			"name": "Players",
			"type": "json",
			"default": "[\n  {\n    \"PlayerAttributes\": {},\n    \"Team\": {},\n    \"LatencyInMs\": {}\n  }\n]",
			"description": "<p>Match information on all players that are currently assigned to the game session. This information is used by the matchmaker to find new players and add them to the existing game.</p> <p>You can include up to 199 <code>Players</code> in a <code>StartMatchBackfill</code> request.</p> <ul> <li> <p>PlayerID, PlayerAttributes, Team -- This information is maintained in the <code>GameSession</code> object, <code>MatchmakerData</code> property, for all players who are currently assigned to the game session. The matchmaker data is in JSON syntax, formatted as a string. For more details, see <a href=\"https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-server.html#match-server-data\"> Match Data</a>. </p> <p>The backfill request must specify the team membership for every player. Do not specify team if you are not using backfill.</p> </li> <li> <p>LatencyInMs -- If the matchmaker uses player latency, include a latency value, in milliseconds, for the Region that the game session is currently in. Do not include latency values for any other Region.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "Players",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Match Backfill"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Match Backfill"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.StartMatchmaking",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Matchmaking"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.StartMatchmaking",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Start Matchmaking",
					"value": "GameLift.StartMatchmaking"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Matchmaking"
					]
				}
			}
		},
		{
			"displayName": "Ticket ID",
			"name": "TicketId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for a matchmaking ticket. If no ticket ID is specified here, Amazon GameLift will generate one in the form of a UUID. Use this identifier to track the matchmaking ticket status and retrieve match results.",
			"routing": {
				"send": {
					"property": "TicketId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Matchmaking"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Configuration Name",
			"name": "ConfigurationName",
			"type": "string",
			"default": "",
			"description": "Name of the matchmaking configuration to use for this request. Matchmaking configurations must exist in the same Region as this request. You can use either the configuration name or ARN value.",
			"routing": {
				"send": {
					"property": "ConfigurationName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Matchmaking"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Players",
			"name": "Players",
			"type": "json",
			"default": "[\n  {\n    \"PlayerAttributes\": {},\n    \"Team\": {},\n    \"LatencyInMs\": {}\n  }\n]",
			"description": "<p>Information on each player to be matched. This information must include a player ID, and may contain player attributes and latency data to be used in the matchmaking process. After a successful match, <code>Player</code> objects contain the name of the team the player is assigned to.</p> <p>You can include up to 10 <code>Players</code> in a <code>StartMatchmaking</code> request.</p>",
			"routing": {
				"send": {
					"property": "Players",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Matchmaking"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Matchmaking"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.StopFleetActions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Fleet Actions"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.StopFleetActions",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Stop Fleet Actions",
					"value": "GameLift.StopFleetActions"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Fleet Actions"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Fleet ID",
			"name": "FleetId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the fleet to stop actions on. You can use either the fleet ID or ARN value.",
			"routing": {
				"send": {
					"property": "FleetId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Fleet Actions"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Actions",
			"name": "Actions",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "List of actions to suspend on the fleet. ",
			"routing": {
				"send": {
					"property": "Actions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Fleet Actions"
					]
				}
			}
		},
		{
			"displayName": "Location",
			"name": "Location",
			"type": "string",
			"default": "",
			"description": "The fleet location to stop fleet actions for. Specify a location in the form of an Amazon Web Services Region code, such as <code>us-west-2</code>.",
			"routing": {
				"send": {
					"property": "Location",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Fleet Actions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Fleet Actions"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.StopGameSessionPlacement",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Game Session Placement"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.StopGameSessionPlacement",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Stop Game Session Placement",
					"value": "GameLift.StopGameSessionPlacement"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Game Session Placement"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Placement ID",
			"name": "PlacementId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for a game session placement to stop.",
			"routing": {
				"send": {
					"property": "PlacementId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Game Session Placement"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Game Session Placement"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.StopMatchmaking",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Matchmaking"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.StopMatchmaking",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Stop Matchmaking",
					"value": "GameLift.StopMatchmaking"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Matchmaking"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Ticket ID",
			"name": "TicketId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for a matchmaking ticket.",
			"routing": {
				"send": {
					"property": "TicketId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Matchmaking"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Matchmaking"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.SuspendGameServerGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Suspend Game Server Group"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.SuspendGameServerGroup",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Suspend Game Server Group",
					"value": "GameLift.SuspendGameServerGroup"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Suspend Game Server Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Game Server Group Name",
			"name": "GameServerGroupName",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the game server group. Use either the name or ARN value.",
			"routing": {
				"send": {
					"property": "GameServerGroupName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Suspend Game Server Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Suspend Actions",
			"name": "SuspendActions",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The activity to suspend for this game server group.",
			"routing": {
				"send": {
					"property": "SuspendActions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Suspend Game Server Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Suspend Game Server Group"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.TagResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.TagResource",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Tag Resource",
					"value": "GameLift.TagResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource ARN",
			"name": "ResourceARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (<a href=\"https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html\">ARN</a>) that uniquely identifies the Amazon GameLift resource that you want to assign tags to. Amazon GameLift includes resource ARNs in the data object for the resource. You can retrieve the ARN by calling a <code>List</code> or <code>Describe</code> operation for the resource type. ",
			"routing": {
				"send": {
					"property": "ResourceARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "A list of one or more tags to assign to the specified Amazon GameLift resource. Tags are developer-defined and structured as key-value pairs. The maximum tag limit may be lower than stated. See <a href=\"https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html\"> Tagging Amazon Web Services Resources</a> for tagging limits.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.UntagResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.UntagResource",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Untag Resource",
					"value": "GameLift.UntagResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource ARN",
			"name": "ResourceARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (<a href=\"https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html\">ARN</a>) that uniquely identifies the Amazon GameLift resource that you want to remove tags from. Amazon GameLift includes resource ARNs in the data object for the resource. You can retrieve the ARN by calling a <code>List</code> or <code>Describe</code> operation for the resource type. ",
			"routing": {
				"send": {
					"property": "ResourceARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tag Keys",
			"name": "TagKeys",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of one or more tag keys to remove from the specified Amazon GameLift resource. ",
			"routing": {
				"send": {
					"property": "TagKeys",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.UpdateAlias",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Alias"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.UpdateAlias",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Update Alias",
					"value": "GameLift.UpdateAlias"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Alias"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Alias ID",
			"name": "AliasId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the alias that you want to update. You can use either the alias ID or ARN value.",
			"routing": {
				"send": {
					"property": "AliasId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Alias"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "A descriptive label that is associated with an alias. Alias names do not need to be unique.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Alias"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "A human-readable description of the alias.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Alias"
					]
				}
			}
		},
		{
			"displayName": "Routing Strategy",
			"name": "RoutingStrategy",
			"type": "json",
			"default": "{\n  \"FleetId\": {},\n  \"Message\": {}\n}",
			"description": "The routing configuration, including routing type and fleet target, for the alias.",
			"routing": {
				"send": {
					"property": "RoutingStrategy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Alias"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Alias"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.UpdateBuild",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Build"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.UpdateBuild",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Update Build",
					"value": "GameLift.UpdateBuild"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Build"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Build ID",
			"name": "BuildId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the build to update. You can use either the build ID or ARN value. ",
			"routing": {
				"send": {
					"property": "BuildId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Build"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "A descriptive label associated with a build. Build names don't need to be unique. ",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Build"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"type": "string",
			"default": "",
			"description": "Version information associated with a build or script. Version strings don't need to be unique.",
			"routing": {
				"send": {
					"property": "Version",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Build"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Build"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.UpdateFleetAttributes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Fleet Attributes"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.UpdateFleetAttributes",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Update Fleet Attributes",
					"value": "GameLift.UpdateFleetAttributes"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Fleet Attributes"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Fleet ID",
			"name": "FleetId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the fleet to update attribute metadata for. You can use either the fleet ID or ARN value.",
			"routing": {
				"send": {
					"property": "FleetId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Fleet Attributes"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "A descriptive label that is associated with a fleet. Fleet names do not need to be unique.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Fleet Attributes"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "A human-readable description of a fleet.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Fleet Attributes"
					]
				}
			}
		},
		{
			"displayName": "New Game Session Protection Policy",
			"name": "NewGameSessionProtectionPolicy",
			"type": "options",
			"default": "NoProtection",
			"description": "<p>The game session protection policy to apply to all new instances created in this fleet. Instances that already exist are not affected. You can set protection for individual instances using <a href=\"https://docs.aws.amazon.com/gamelift/latest/apireference/API_UpdateGameSession.html\">UpdateGameSession</a> .</p> <ul> <li> <p> <b>NoProtection</b> -- The game session can be terminated during a scale-down event.</p> </li> <li> <p> <b>FullProtection</b> -- If the game session is in an <code>ACTIVE</code> status, it cannot be terminated during a scale-down event.</p> </li> </ul>",
			"options": [
				{
					"name": "No Protection",
					"value": "NoProtection"
				},
				{
					"name": "Full Protection",
					"value": "FullProtection"
				}
			],
			"routing": {
				"send": {
					"property": "NewGameSessionProtectionPolicy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Fleet Attributes"
					]
				}
			}
		},
		{
			"displayName": "Resource Creation Limit Policy",
			"name": "ResourceCreationLimitPolicy",
			"type": "json",
			"default": "{\n  \"PolicyPeriodInMinutes\": {}\n}",
			"description": "Policy settings that limit the number of game sessions an individual player can create over a span of time. ",
			"routing": {
				"send": {
					"property": "ResourceCreationLimitPolicy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Fleet Attributes"
					]
				}
			}
		},
		{
			"displayName": "Metric Groups",
			"name": "MetricGroups",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The name of a metric group to add this fleet to. Use a metric group in Amazon CloudWatch to aggregate the metrics from multiple fleets. Provide an existing metric group name, or create a new metric group by providing a new name. A fleet can only be in one metric group at a time.",
			"routing": {
				"send": {
					"property": "MetricGroups",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Fleet Attributes"
					]
				}
			}
		},
		{
			"displayName": "Anywhere Configuration",
			"name": "AnywhereConfiguration",
			"type": "json",
			"default": "{}",
			"description": "Amazon GameLift Anywhere configuration options.",
			"routing": {
				"send": {
					"property": "AnywhereConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Fleet Attributes"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Fleet Attributes"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.UpdateFleetCapacity",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Fleet Capacity"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.UpdateFleetCapacity",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Update Fleet Capacity",
					"value": "GameLift.UpdateFleetCapacity"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Fleet Capacity"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Fleet ID",
			"name": "FleetId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the fleet to update capacity settings for. You can use either the fleet ID or ARN value.",
			"routing": {
				"send": {
					"property": "FleetId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Fleet Capacity"
					]
				}
			}
		},
		{
			"displayName": "Desired Instances",
			"name": "DesiredInstances",
			"type": "number",
			"default": 0,
			"description": "The number of Amazon EC2 instances you want to maintain in the specified fleet location. This value must fall between the minimum and maximum size limits.",
			"routing": {
				"send": {
					"property": "DesiredInstances",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Fleet Capacity"
					]
				}
			}
		},
		{
			"displayName": "Min Size",
			"name": "MinSize",
			"type": "number",
			"default": 0,
			"description": "The minimum number of instances that are allowed in the specified fleet location. If this parameter is not set, the default is 0.",
			"routing": {
				"send": {
					"property": "MinSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Fleet Capacity"
					]
				}
			}
		},
		{
			"displayName": "Max Size",
			"name": "MaxSize",
			"type": "number",
			"default": 0,
			"description": "The maximum number of instances that are allowed in the specified fleet location. If this parameter is not set, the default is 1.",
			"routing": {
				"send": {
					"property": "MaxSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Fleet Capacity"
					]
				}
			}
		},
		{
			"displayName": "Location",
			"name": "Location",
			"type": "string",
			"default": "",
			"description": "The name of a remote location to update fleet capacity settings for, in the form of an Amazon Web Services Region code such as <code>us-west-2</code>.",
			"routing": {
				"send": {
					"property": "Location",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Fleet Capacity"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Fleet Capacity"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.UpdateFleetPortSettings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Fleet Port Settings"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.UpdateFleetPortSettings",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Update Fleet Port Settings",
					"value": "GameLift.UpdateFleetPortSettings"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Fleet Port Settings"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Fleet ID",
			"name": "FleetId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the fleet to update port settings for. You can use either the fleet ID or ARN value.",
			"routing": {
				"send": {
					"property": "FleetId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Fleet Port Settings"
					]
				}
			}
		},
		{
			"displayName": "Inbound Permission Authorizations",
			"name": "InboundPermissionAuthorizations",
			"type": "json",
			"default": "[\n  {\n    \"ToPort\": {},\n    \"IpRange\": {},\n    \"Protocol\": {}\n  }\n]",
			"description": "A collection of port settings to be added to the fleet resource.",
			"routing": {
				"send": {
					"property": "InboundPermissionAuthorizations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Fleet Port Settings"
					]
				}
			}
		},
		{
			"displayName": "Inbound Permission Revocations",
			"name": "InboundPermissionRevocations",
			"type": "json",
			"default": "[\n  {\n    \"ToPort\": {},\n    \"IpRange\": {},\n    \"Protocol\": {}\n  }\n]",
			"description": "A collection of port settings to be removed from the fleet resource.",
			"routing": {
				"send": {
					"property": "InboundPermissionRevocations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Fleet Port Settings"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Fleet Port Settings"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.UpdateGameServer",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Game Server"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.UpdateGameServer",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Update Game Server",
					"value": "GameLift.UpdateGameServer"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Game Server"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Game Server Group Name",
			"name": "GameServerGroupName",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the game server group where the game server is running.",
			"routing": {
				"send": {
					"property": "GameServerGroupName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Game Server"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Game Server ID",
			"name": "GameServerId",
			"type": "string",
			"default": "",
			"description": "A custom string that uniquely identifies the game server to update.",
			"routing": {
				"send": {
					"property": "GameServerId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Game Server"
					]
				}
			}
		},
		{
			"displayName": "Game Server Data",
			"name": "GameServerData",
			"type": "string",
			"default": "",
			"description": "A set of custom game server properties, formatted as a single string value. This data is passed to a game client or service when it requests information on game servers. ",
			"routing": {
				"send": {
					"property": "GameServerData",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Game Server"
					]
				}
			}
		},
		{
			"displayName": "Utilization Status",
			"name": "UtilizationStatus",
			"type": "options",
			"default": "AVAILABLE",
			"description": "Indicates whether the game server is available or is currently hosting gameplay.",
			"options": [
				{
					"name": "AVAILABLE",
					"value": "AVAILABLE"
				},
				{
					"name": "UTILIZED",
					"value": "UTILIZED"
				}
			],
			"routing": {
				"send": {
					"property": "UtilizationStatus",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Game Server"
					]
				}
			}
		},
		{
			"displayName": "Health Check",
			"name": "HealthCheck",
			"type": "options",
			"default": "HEALTHY",
			"description": "Indicates health status of the game server. A request that includes this parameter updates the game server's <i>LastHealthCheckTime</i> timestamp. ",
			"options": [
				{
					"name": "HEALTHY",
					"value": "HEALTHY"
				}
			],
			"routing": {
				"send": {
					"property": "HealthCheck",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Game Server"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Game Server"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.UpdateGameServerGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Game Server Group"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.UpdateGameServerGroup",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Update Game Server Group",
					"value": "GameLift.UpdateGameServerGroup"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Game Server Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Game Server Group Name",
			"name": "GameServerGroupName",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the game server group. Use either the name or ARN value.",
			"routing": {
				"send": {
					"property": "GameServerGroupName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Game Server Group"
					]
				}
			}
		},
		{
			"displayName": "Role Arn",
			"name": "RoleArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (<a href=\"https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html\">ARN</a>) for an IAM role that allows Amazon GameLift to access your Amazon EC2 Auto Scaling groups.",
			"routing": {
				"send": {
					"property": "RoleArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Game Server Group"
					]
				}
			}
		},
		{
			"displayName": "Instance Definitions",
			"name": "InstanceDefinitions",
			"type": "json",
			"default": "[\n  {\n    \"WeightedCapacity\": {}\n  }\n]",
			"description": "An updated list of Amazon EC2 instance types to use in the Auto Scaling group. The instance definitions must specify at least two different instance types that are supported by Amazon GameLift FleetIQ. This updated list replaces the entire current list of instance definitions for the game server group. For more information on instance types, see <a href=\"https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html\">EC2 Instance Types</a> in the <i>Amazon EC2 User Guide</i>. You can optionally specify capacity weighting for each instance type. If no weight value is specified for an instance type, it is set to the default value \"1\". For more information about capacity weighting, see <a href=\"https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-instance-weighting.html\"> Instance Weighting for Amazon EC2 Auto Scaling</a> in the Amazon EC2 Auto Scaling User Guide.",
			"routing": {
				"send": {
					"property": "InstanceDefinitions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Game Server Group"
					]
				}
			}
		},
		{
			"displayName": "Game Server Protection Policy",
			"name": "GameServerProtectionPolicy",
			"type": "options",
			"default": "NO_PROTECTION",
			"description": "A flag that indicates whether instances in the game server group are protected from early termination. Unprotected instances that have active game servers running might be terminated during a scale-down event, causing players to be dropped from the game. Protected instances cannot be terminated while there are active game servers running except in the event of a forced game server group deletion (see ). An exception to this is with Spot Instances, which can be terminated by Amazon Web Services regardless of protection status. This property is set to <code>NO_PROTECTION</code> by default.",
			"options": [
				{
					"name": "NO PROTECTION",
					"value": "NO_PROTECTION"
				},
				{
					"name": "FULL PROTECTION",
					"value": "FULL_PROTECTION"
				}
			],
			"routing": {
				"send": {
					"property": "GameServerProtectionPolicy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Game Server Group"
					]
				}
			}
		},
		{
			"displayName": "Balancing Strategy",
			"name": "BalancingStrategy",
			"type": "options",
			"default": "SPOT_ONLY",
			"description": "<p>Indicates how Amazon GameLift FleetIQ balances the use of Spot Instances and On-Demand Instances in the game server group. Method options include the following:</p> <ul> <li> <p> <code>SPOT_ONLY</code> - Only Spot Instances are used in the game server group. If Spot Instances are unavailable or not viable for game hosting, the game server group provides no hosting capacity until Spot Instances can again be used. Until then, no new instances are started, and the existing nonviable Spot Instances are terminated (after current gameplay ends) and are not replaced.</p> </li> <li> <p> <code>SPOT_PREFERRED</code> - (default value) Spot Instances are used whenever available in the game server group. If Spot Instances are unavailable, the game server group continues to provide hosting capacity by falling back to On-Demand Instances. Existing nonviable Spot Instances are terminated (after current gameplay ends) and are replaced with new On-Demand Instances.</p> </li> <li> <p> <code>ON_DEMAND_ONLY</code> - Only On-Demand Instances are used in the game server group. No Spot Instances are used, even when available, while this balancing strategy is in force.</p> </li> </ul>",
			"options": [
				{
					"name": "SPOT ONLY",
					"value": "SPOT_ONLY"
				},
				{
					"name": "SPOT PREFERRED",
					"value": "SPOT_PREFERRED"
				},
				{
					"name": "ON DEMAND ONLY",
					"value": "ON_DEMAND_ONLY"
				}
			],
			"routing": {
				"send": {
					"property": "BalancingStrategy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Game Server Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Game Server Group"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.UpdateGameSession",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Game Session"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.UpdateGameSession",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Update Game Session",
					"value": "GameLift.UpdateGameSession"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Game Session"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Game Session ID",
			"name": "GameSessionId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the game session to update. ",
			"routing": {
				"send": {
					"property": "GameSessionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Game Session"
					]
				}
			}
		},
		{
			"displayName": "Maximum Player Session Count",
			"name": "MaximumPlayerSessionCount",
			"type": "number",
			"default": 0,
			"description": "The maximum number of players that can be connected simultaneously to the game session.",
			"routing": {
				"send": {
					"property": "MaximumPlayerSessionCount",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Game Session"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "A descriptive label that is associated with a game session. Session names do not need to be unique.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Game Session"
					]
				}
			}
		},
		{
			"displayName": "Player Session Creation Policy",
			"name": "PlayerSessionCreationPolicy",
			"type": "options",
			"default": "ACCEPT_ALL",
			"description": "A policy that determines whether the game session is accepting new players.",
			"options": [
				{
					"name": "ACCEPT ALL",
					"value": "ACCEPT_ALL"
				},
				{
					"name": "DENY ALL",
					"value": "DENY_ALL"
				}
			],
			"routing": {
				"send": {
					"property": "PlayerSessionCreationPolicy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Game Session"
					]
				}
			}
		},
		{
			"displayName": "Protection Policy",
			"name": "ProtectionPolicy",
			"type": "options",
			"default": "NoProtection",
			"description": "<p>Game session protection policy to apply to this game session only.</p> <ul> <li> <p> <b>NoProtection</b> -- The game session can be terminated during a scale-down event.</p> </li> <li> <p> <b>FullProtection</b> -- If the game session is in an <code>ACTIVE</code> status, it cannot be terminated during a scale-down event.</p> </li> </ul>",
			"options": [
				{
					"name": "No Protection",
					"value": "NoProtection"
				},
				{
					"name": "Full Protection",
					"value": "FullProtection"
				}
			],
			"routing": {
				"send": {
					"property": "ProtectionPolicy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Game Session"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Game Session"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.UpdateGameSessionQueue",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Game Session Queue"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.UpdateGameSessionQueue",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Update Game Session Queue",
					"value": "GameLift.UpdateGameSessionQueue"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Game Session Queue"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "A descriptive label that is associated with game session queue. Queue names must be unique within each Region. You can use either the queue ID or ARN value. ",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Game Session Queue"
					]
				}
			}
		},
		{
			"displayName": "Timeout In Seconds",
			"name": "TimeoutInSeconds",
			"type": "number",
			"default": 0,
			"description": "The maximum time, in seconds, that a new game session placement request remains in the queue. When a request exceeds this time, the game session placement changes to a <code>TIMED_OUT</code> status.",
			"routing": {
				"send": {
					"property": "TimeoutInSeconds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Game Session Queue"
					]
				}
			}
		},
		{
			"displayName": "Player Latency Policies",
			"name": "PlayerLatencyPolicies",
			"type": "json",
			"default": "[\n  {\n    \"PolicyDurationSeconds\": {}\n  }\n]",
			"description": "A set of policies that act as a sliding cap on player latency. FleetIQ works to deliver low latency for most players in a game session. These policies ensure that no individual player can be placed into a game with unreasonably high latency. Use multiple policies to gradually relax latency requirements a step at a time. Multiple policies are applied based on their maximum allowed latency, starting with the lowest value. When updating policies, provide a complete collection of policies.",
			"routing": {
				"send": {
					"property": "PlayerLatencyPolicies",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Game Session Queue"
					]
				}
			}
		},
		{
			"displayName": "Destinations",
			"name": "Destinations",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "A list of fleets and/or fleet aliases that can be used to fulfill game session placement requests in the queue. Destinations are identified by either a fleet ARN or a fleet alias ARN, and are listed in order of placement preference. When updating this list, provide a complete list of destinations.",
			"routing": {
				"send": {
					"property": "Destinations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Game Session Queue"
					]
				}
			}
		},
		{
			"displayName": "Filter Configuration",
			"name": "FilterConfiguration",
			"type": "json",
			"default": "{\n  \"AllowedLocations\": [\n    null\n  ]\n}",
			"description": "A list of locations where a queue is allowed to place new game sessions. Locations are specified in the form of Amazon Web Services Region codes, such as <code>us-west-2</code>. If this parameter is not set, game sessions can be placed in any queue location. To remove an existing filter configuration, pass in an empty set.",
			"routing": {
				"send": {
					"property": "FilterConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Game Session Queue"
					]
				}
			}
		},
		{
			"displayName": "Priority Configuration",
			"name": "PriorityConfiguration",
			"type": "json",
			"default": "{\n  \"PriorityOrder\": [\n    null\n  ],\n  \"LocationOrder\": {}\n}",
			"description": "Custom settings to use when prioritizing destinations and locations for game session placements. This configuration replaces the FleetIQ default prioritization process. Priority types that are not explicitly named will be automatically applied at the end of the prioritization process. To remove an existing priority configuration, pass in an empty set.",
			"routing": {
				"send": {
					"property": "PriorityConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Game Session Queue"
					]
				}
			}
		},
		{
			"displayName": "Custom Event Data",
			"name": "CustomEventData",
			"type": "string",
			"default": "",
			"description": "Information to be added to all events that are related to this game session queue.",
			"routing": {
				"send": {
					"property": "CustomEventData",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Game Session Queue"
					]
				}
			}
		},
		{
			"displayName": "Notification Target",
			"name": "NotificationTarget",
			"type": "string",
			"default": "",
			"description": "An SNS topic ARN that is set up to receive game session placement notifications. See <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/queue-notification.html\"> Setting up notifications for game session placement</a>.",
			"routing": {
				"send": {
					"property": "NotificationTarget",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Game Session Queue"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Game Session Queue"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.UpdateMatchmakingConfiguration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Matchmaking Configuration"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.UpdateMatchmakingConfiguration",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Update Matchmaking Configuration",
					"value": "GameLift.UpdateMatchmakingConfiguration"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Matchmaking Configuration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the matchmaking configuration to update. You can use either the configuration name or ARN value. ",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Matchmaking Configuration"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "A description for the matchmaking configuration.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Matchmaking Configuration"
					]
				}
			}
		},
		{
			"displayName": "Game Session Queue Arns",
			"name": "GameSessionQueueArns",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The Amazon Resource Name (<a href=\"https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html\">ARN</a>) that is assigned to a Amazon GameLift game session queue resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::gamesessionqueue/&lt;queue name&gt;</code>. Queues can be located in any Region. Queues are used to start new Amazon GameLift-hosted game sessions for matches that are created with this matchmaking configuration. If <code>FlexMatchMode</code> is set to <code>STANDALONE</code>, do not set this parameter.",
			"routing": {
				"send": {
					"property": "GameSessionQueueArns",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Matchmaking Configuration"
					]
				}
			}
		},
		{
			"displayName": "Request Timeout Seconds",
			"name": "RequestTimeoutSeconds",
			"type": "number",
			"default": 0,
			"description": "The maximum duration, in seconds, that a matchmaking ticket can remain in process before timing out. Requests that fail due to timing out can be resubmitted as needed.",
			"routing": {
				"send": {
					"property": "RequestTimeoutSeconds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Matchmaking Configuration"
					]
				}
			}
		},
		{
			"displayName": "Acceptance Timeout Seconds",
			"name": "AcceptanceTimeoutSeconds",
			"type": "number",
			"default": 0,
			"description": "The length of time (in seconds) to wait for players to accept a proposed match, if acceptance is required.",
			"routing": {
				"send": {
					"property": "AcceptanceTimeoutSeconds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Matchmaking Configuration"
					]
				}
			}
		},
		{
			"displayName": "Acceptance Required",
			"name": "AcceptanceRequired",
			"type": "boolean",
			"default": true,
			"description": "A flag that indicates whether a match that was created with this configuration must be accepted by the matched players. To require acceptance, set to TRUE. With this option enabled, matchmaking tickets use the status <code>REQUIRES_ACCEPTANCE</code> to indicate when a completed potential match is waiting for player acceptance. ",
			"routing": {
				"send": {
					"property": "AcceptanceRequired",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Matchmaking Configuration"
					]
				}
			}
		},
		{
			"displayName": "Rule Set Name",
			"name": "RuleSetName",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the matchmaking rule set to use with this configuration. You can use either the rule set name or ARN value. A matchmaking configuration can only use rule sets that are defined in the same Region.",
			"routing": {
				"send": {
					"property": "RuleSetName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Matchmaking Configuration"
					]
				}
			}
		},
		{
			"displayName": "Notification Target",
			"name": "NotificationTarget",
			"type": "string",
			"default": "",
			"description": "An SNS topic ARN that is set up to receive matchmaking notifications. See <a href=\"https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-notification.html\"> Setting up notifications for matchmaking</a> for more information.",
			"routing": {
				"send": {
					"property": "NotificationTarget",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Matchmaking Configuration"
					]
				}
			}
		},
		{
			"displayName": "Additional Player Count",
			"name": "AdditionalPlayerCount",
			"type": "number",
			"default": 0,
			"description": "The number of player slots in a match to keep open for future players. For example, if the configuration's rule set specifies a match for a single 12-person team, and the additional player count is set to 2, only 10 players are selected for the match. This parameter is not used if <code>FlexMatchMode</code> is set to <code>STANDALONE</code>.",
			"routing": {
				"send": {
					"property": "AdditionalPlayerCount",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Matchmaking Configuration"
					]
				}
			}
		},
		{
			"displayName": "Custom Event Data",
			"name": "CustomEventData",
			"type": "string",
			"default": "",
			"description": "Information to add to all events related to the matchmaking configuration. ",
			"routing": {
				"send": {
					"property": "CustomEventData",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Matchmaking Configuration"
					]
				}
			}
		},
		{
			"displayName": "Game Properties",
			"name": "GameProperties",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "A set of custom properties for a game session, formatted as key:value pairs. These properties are passed to a game server process with a request to start a new game session (see <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-startsession\">Start a Game Session</a>). This information is added to the new <code>GameSession</code> object that is created for a successful match. This parameter is not used if <code>FlexMatchMode</code> is set to <code>STANDALONE</code>.",
			"routing": {
				"send": {
					"property": "GameProperties",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Matchmaking Configuration"
					]
				}
			}
		},
		{
			"displayName": "Game Session Data",
			"name": "GameSessionData",
			"type": "string",
			"default": "",
			"description": "A set of custom game session properties, formatted as a single string value. This data is passed to a game server process with a request to start a new game session (see <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-startsession\">Start a Game Session</a>). This information is added to the game session that is created for a successful match. This parameter is not used if <code>FlexMatchMode</code> is set to <code>STANDALONE</code>.",
			"routing": {
				"send": {
					"property": "GameSessionData",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Matchmaking Configuration"
					]
				}
			}
		},
		{
			"displayName": "Backfill Mode",
			"name": "BackfillMode",
			"type": "options",
			"default": "AUTOMATIC",
			"description": "The method that is used to backfill game sessions created with this matchmaking configuration. Specify MANUAL when your game manages backfill requests manually or does not use the match backfill feature. Specify AUTOMATIC to have GameLift create a match backfill request whenever a game session has one or more open slots. Learn more about manual and automatic backfill in <a href=\"https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-backfill.html\">Backfill Existing Games with FlexMatch</a>. Automatic backfill is not available when <code>FlexMatchMode</code> is set to <code>STANDALONE</code>.",
			"options": [
				{
					"name": "AUTOMATIC",
					"value": "AUTOMATIC"
				},
				{
					"name": "MANUAL",
					"value": "MANUAL"
				}
			],
			"routing": {
				"send": {
					"property": "BackfillMode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Matchmaking Configuration"
					]
				}
			}
		},
		{
			"displayName": "Flex Match Mode",
			"name": "FlexMatchMode",
			"type": "options",
			"default": "STANDALONE",
			"description": "<p>Indicates whether this matchmaking configuration is being used with Amazon GameLift hosting or as a standalone matchmaking solution. </p> <ul> <li> <p> <b>STANDALONE</b> - FlexMatch forms matches and returns match information, including players and team assignments, in a <a href=\"https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-events.html#match-events-matchmakingsucceeded\"> MatchmakingSucceeded</a> event.</p> </li> <li> <p> <b>WITH_QUEUE</b> - FlexMatch forms matches and uses the specified Amazon GameLift queue to start a game session for the match. </p> </li> </ul>",
			"options": [
				{
					"name": "STANDALONE",
					"value": "STANDALONE"
				},
				{
					"name": "WITH QUEUE",
					"value": "WITH_QUEUE"
				}
			],
			"routing": {
				"send": {
					"property": "FlexMatchMode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Matchmaking Configuration"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Matchmaking Configuration"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.UpdateRuntimeConfiguration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Runtime Configuration"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.UpdateRuntimeConfiguration",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Update Runtime Configuration",
					"value": "GameLift.UpdateRuntimeConfiguration"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Runtime Configuration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Fleet ID",
			"name": "FleetId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the fleet to update runtime configuration for. You can use either the fleet ID or ARN value.",
			"routing": {
				"send": {
					"property": "FleetId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Runtime Configuration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Runtime Configuration",
			"name": "RuntimeConfiguration",
			"type": "json",
			"default": "{\n  \"ServerProcesses\": [\n    {\n      \"LaunchPath\": {},\n      \"Parameters\": {},\n      \"ConcurrentExecutions\": {}\n    }\n  ],\n  \"MaxConcurrentGameSessionActivations\": {},\n  \"GameSessionActivationTimeoutSeconds\": {}\n}",
			"description": "Instructions for launching server processes on each instance in the fleet. Server processes run either a custom game build executable or a Realtime Servers script. The runtime configuration lists the types of server processes to run on an instance, how to launch them, and the number of processes to run concurrently.",
			"routing": {
				"send": {
					"property": "RuntimeConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Runtime Configuration"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Runtime Configuration"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.UpdateScript",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Script"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.UpdateScript",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Update Script",
					"value": "GameLift.UpdateScript"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Script"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Script ID",
			"name": "ScriptId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the Realtime script to update. You can use either the script ID or ARN value.",
			"routing": {
				"send": {
					"property": "ScriptId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Script"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "A descriptive label that is associated with a script. Script names don't need to be unique.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Script"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"type": "string",
			"default": "",
			"description": "Version information associated with a build or script. Version strings don't need to be unique.",
			"routing": {
				"send": {
					"property": "Version",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Script"
					]
				}
			}
		},
		{
			"displayName": "Storage Location",
			"name": "StorageLocation",
			"type": "json",
			"default": "{\n  \"Key\": {},\n  \"RoleArn\": {},\n  \"ObjectVersion\": {}\n}",
			"description": "The location of the Amazon S3 bucket where a zipped file containing your Realtime scripts is stored. The storage location must specify the Amazon S3 bucket name, the zip file name (the \"key\"), and a role ARN that allows Amazon GameLift to access the Amazon S3 storage location. The S3 bucket must be in the same Region where you want to create a new script. By default, Amazon GameLift uploads the latest version of the zip file; if you have S3 object versioning turned on, you can use the <code>ObjectVersion</code> parameter to specify an earlier version. ",
			"routing": {
				"send": {
					"property": "StorageLocation",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Script"
					]
				}
			}
		},
		{
			"displayName": "Zip File",
			"name": "ZipFile",
			"type": "string",
			"default": "",
			"description": "<p>A data object containing your Realtime scripts and dependencies as a zip file. The zip file can have one or multiple files. Maximum size of a zip file is 5 MB.</p> <p>When using the Amazon Web Services CLI tool to create a script, this parameter is set to the zip file name. It must be prepended with the string \"fileb://\" to indicate that the file data is a binary object. For example: <code>--zip-file fileb://myRealtimeScript.zip</code>.</p>",
			"routing": {
				"send": {
					"property": "ZipFile",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Script"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Script"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=GameLift.ValidateMatchmakingRuleSet",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Validate Matchmaking Rule Set"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "GameLift.ValidateMatchmakingRuleSet",
			"type": "options",
			"options": [
				{
					"name": "Game Lift Validate Matchmaking Rule Set",
					"value": "GameLift.ValidateMatchmakingRuleSet"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Validate Matchmaking Rule Set"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Rule Set Body",
			"name": "RuleSetBody",
			"type": "string",
			"default": "",
			"description": "A collection of matchmaking rules to validate, formatted as a JSON string.",
			"routing": {
				"send": {
					"property": "RuleSetBody",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Validate Matchmaking Rule Set"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Validate Matchmaking Rule Set"
					]
				}
			}
		},
];
