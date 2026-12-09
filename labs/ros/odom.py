import json, math, rclpy
from nav_msgs.msg import Odometry
from rclpy.qos import qos_profile_sensor_data
rclpy.init()
node = rclpy.create_node('dashboard_observer')
def pose(msg):
    p, q = msg.pose.pose.position, msg.pose.pose.orientation
    yaw = math.atan2(2*(q.w*q.z+q.x*q.y), 1-2*(q.y*q.y+q.z*q.z))
    print(json.dumps(dict(x=p.x, y=p.y, yaw=yaw,
                          frame=msg.header.frame_id)), flush=True)
node.create_subscription(Odometry, '/odom', pose, qos_profile_sensor_data)
try:
    rclpy.spin(node)
finally:
    node.destroy_node()
    rclpy.shutdown()
