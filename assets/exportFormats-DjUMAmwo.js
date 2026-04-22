function d(e){const o=s(e),t=new Blob([o],{type:"application/xml"});a(t,`${e.id}_openscenario.xosc`)}function s(e){const o=e.trajectory[0];return e.criticalMoments[0]||e.duration/2,`<?xml version="1.0" encoding="UTF-8"?>
<OpenSCENARIO>
  <FileHeader revMajor="1" revMinor="1" date="${new Date().toISOString()}" description="JLR Test Scenario ${e.id}" author="Delby AI ALKS Accelerator"/>

  <ParameterDeclarations/>

  <CatalogLocations/>

  <RoadNetwork>
    <LogicFile filepath=""/>
    <SceneGraphFile filepath=""/>
  </RoadNetwork>

  <Entities>
    <ScenarioObject name="Ego">
      <Vehicle name="JLR_Test_Vehicle" vehicleCategory="car">
        <ParameterDeclarations/>
        <Performance maxSpeed="70" maxAcceleration="10" maxDeceleration="10"/>
        <BoundingBox>
          <Center x="1.5" y="0" z="0.9"/>
          <Dimensions width="2.0" length="4.5" height="1.8"/>
        </BoundingBox>
        <Axles>
          <FrontAxle maxSteering="0.5" wheelDiameter="0.6" trackWidth="1.8" positionX="2.8" positionZ="0.3"/>
          <RearAxle maxSteering="0.0" wheelDiameter="0.6" trackWidth="1.8" positionX="0.0" positionZ="0.3"/>
        </Axles>
        <Properties/>
      </Vehicle>
    </ScenarioObject>
  </Entities>

  <Storyboard>
    <Init>
      <Actions>
        <Private entityRef="Ego">
          <PrivateAction>
            <TeleportAction>
              <Position>
                <WorldPosition x="${o.position[0]}" y="${o.position[1]}" z="${o.position[2]}" h="0" p="0" r="0"/>
              </Position>
            </TeleportAction>
          </PrivateAction>
          <PrivateAction>
            <LongitudinalAction>
              <SpeedAction>
                <SpeedActionDynamics dynamicsShape="step" value="0" dynamicsDimension="time"/>
                <SpeedActionTarget>
                  <AbsoluteTargetSpeed value="${e.avgVelocity}"/>
                </SpeedActionTarget>
              </SpeedAction>
            </LongitudinalAction>
          </PrivateAction>
        </Private>
      </Actions>
    </Init>

    <Story name="Story_${e.category}">
      <ParameterDeclarations/>
      <Act name="Act_Scenario">
        <ManeuverGroup maximumExecutionCount="1" name="ManeuverGroup_Ego">
          <Actors selectTriggeringEntities="false">
            <EntityRef entityRef="Ego"/>
          </Actors>
          <Maneuver name="Maneuver_${e.category}">
            <Event name="Event_${e.category}" priority="overwrite">
              <Action name="Action_Trajectory">
                <PrivateAction>
                  <RoutingAction>
                    <FollowTrajectoryAction>
                      <Trajectory name="Trajectory_${e.id}" closed="false">
                        <ParameterDeclarations/>
                        <Shape>
                          <Polyline>
${e.trajectory.slice(0,Math.min(e.trajectory.length,100)).map(t=>`                            <Vertex time="${t.timestamp}">
                              <Position>
                                <WorldPosition x="${t.position[0].toFixed(3)}" y="${t.position[1].toFixed(3)}" z="${t.position[2].toFixed(3)}"/>
                              </Position>
                            </Vertex>`).join(`
`)}
                          </Polyline>
                        </Shape>
                      </Trajectory>
                      <TimeReference>
                        <None/>
                      </TimeReference>
                      <TrajectoryFollowingMode followingMode="position"/>
                    </FollowTrajectoryAction>
                  </RoutingAction>
                </PrivateAction>
              </Action>
              <StartTrigger>
                <ConditionGroup>
                  <Condition name="StartCondition" delay="0" conditionEdge="rising">
                    <ByValueCondition>
                      <SimulationTimeCondition value="0" rule="greaterThan"/>
                    </ByValueCondition>
                  </Condition>
                </ConditionGroup>
              </StartTrigger>
            </Event>
          </Maneuver>
        </ManeuverGroup>
        <StartTrigger>
          <ConditionGroup>
            <Condition name="ActStartCondition" delay="0" conditionEdge="rising">
              <ByValueCondition>
                <SimulationTimeCondition value="0" rule="greaterThan"/>
              </ByValueCondition>
            </Condition>
          </ConditionGroup>
        </StartTrigger>
        <StopTrigger/>
      </Act>
    </Story>
    <StopTrigger/>
  </Storyboard>
</OpenSCENARIO>`}function p(e){const o=g(e),t=new Blob([o],{type:"application/xml"});a(t,`${e.id}_opendrive.xodr`)}function g(e){const o=e.category.includes("highway")?"motorway":e.category.includes("urban")?"urban":"rural";return`<?xml version="1.0" encoding="UTF-8"?>
<OpenDRIVE>
  <header revMajor="1" revMinor="6" name="${e.id}" version="1.0" date="${new Date().toISOString()}">
    <geoReference><![CDATA[+proj=tmerc +lat_0=0 +lon_0=0 +k=1 +x_0=0 +y_0=0 +datum=WGS84 +units=m +no_defs]]></geoReference>
  </header>

  <road name="Road_${e.id}" length="${e.trajectory[e.trajectory.length-1].position[0]}" id="1" junction="-1">
    <link/>
    <type s="0" type="${o}">
      <speed max="${e.avgVelocity*1.5}" unit="m/s"/>
    </type>
    <planView>
      <geometry s="0" x="0" y="0" hdg="0" length="${e.trajectory[e.trajectory.length-1].position[0]}">
        <line/>
      </geometry>
    </planView>
    <elevationProfile>
      <elevation s="0" a="0" b="0" c="0" d="0"/>
    </elevationProfile>
    <lateralProfile/>
    <lanes>
      <laneSection s="0">
        <left>
          <lane id="1" type="driving" level="false">
            <link/>
            <width sOffset="0" a="3.5" b="0" c="0" d="0"/>
            <roadMark sOffset="0" type="solid" weight="standard" color="white" width="0.15"/>
          </lane>
        </left>
        <center>
          <lane id="0" type="none" level="false">
            <link/>
            <roadMark sOffset="0" type="solid" weight="standard" color="white" width="0.15"/>
          </lane>
        </center>
        <right>
          <lane id="-1" type="driving" level="false">
            <link/>
            <width sOffset="0" a="3.5" b="0" c="0" d="0"/>
            <roadMark sOffset="0" type="broken" weight="standard" color="white" width="0.15"/>
          </lane>
          <lane id="-2" type="driving" level="false">
            <link/>
            <width sOffset="0" a="3.5" b="0" c="0" d="0"/>
            <roadMark sOffset="0" type="solid" weight="standard" color="white" width="0.15"/>
          </lane>
        </right>
      </laneSection>
    </lanes>
  </road>
</OpenDRIVE>`}function m(e){const o=JSON.stringify(e,null,2),t=new Blob([o],{type:"application/json"});a(t,`${e.id}.json`)}function y(e){const t=[["timestamp","pos_x","pos_y","pos_z","vel_x","vel_y","vel_z","ego_velocity","lateral_accel","longitudinal_accel","steering_angle","wiper_speed","ambient_temp","lux_level"]];e.trajectory.forEach((i,c)=>{const r=e.telemetry[c]||e.telemetry[e.telemetry.length-1];t.push([i.timestamp.toFixed(3),i.position[0].toFixed(3),i.position[1].toFixed(3),i.position[2].toFixed(3),i.velocity[0].toFixed(3),i.velocity[1].toFixed(3),i.velocity[2].toFixed(3),r.egoVelocity.toFixed(3),r.lateralAcceleration.toFixed(3),r.longitudinalAcceleration.toFixed(3),r.steeringAngle.toFixed(3),r.wiperSpeed,r.ambientTemp.toFixed(1),r.luxLevel.toFixed(0)])});const n=t.map(i=>i.join(",")).join(`
`),l=new Blob([n],{type:"text/csv"});a(l,`${e.id}.csv`)}async function u(e,o){switch(await new Promise(t=>setTimeout(t,500)),o){case"openscenario":d(e);break;case"opendrive":p(e);break;case"json":m(e);break;case"csv":y(e);break;default:throw new Error(`Unknown export format: ${o}`)}}async function x(e,o){const t=performance.now();for(const l of e)await u(l,o),await new Promise(i=>setTimeout(i,100));const n=((performance.now()-t)/1e3).toFixed(1);h(`Exported ${e.length} scenarios in ${n}s`)}function a(e,o){const t=URL.createObjectURL(e),n=document.createElement("a");n.href=t,n.download=o,document.body.appendChild(n),n.click(),document.body.removeChild(n),URL.revokeObjectURL(t)}function h(e){typeof window<"u"&&console.log(`✓ ${e}`)}export{x as batchExport,y as exportToCSV,u as exportToFormat,m as exportToJSON,p as exportToOpenDRIVE,d as exportToOpenSCENARIO};
