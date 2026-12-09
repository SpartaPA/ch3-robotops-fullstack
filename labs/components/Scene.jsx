'use client';
import * as T from 'three';
import {useEffect,useRef} from 'react';
export default function Scene({pose}){
  const mount=useRef(null),draw=useRef(null);
  useEffect(()=>{
    const renderer=new T.WebGLRenderer({antialias:true});
    renderer.setSize(600,360); mount.current.append(renderer.domElement);
    const scene=new T.Scene(), camera=new T.PerspectiveCamera(45,5/3,.1,50);
    camera.position.set(3,4,4); camera.lookAt(0,0,0);
    const grid=new T.GridHelper(8,8); scene.add(grid);
    const robot=new T.Mesh(new T.BoxGeometry(.6,.25,.35),
      new T.MeshNormalMaterial()); scene.add(robot);
    draw.current=p=>{robot.position.set(p.x,.125,-p.y);
      robot.rotation.y=p.yaw; renderer.render(scene,camera)};
    renderer.render(scene,camera);
    return ()=>{draw.current=null;robot.geometry.dispose();
      robot.material.dispose();grid.geometry.dispose();grid.material.dispose();
      renderer.domElement.remove();renderer.dispose()};
  },[]);
  useEffect(()=>{if(pose)draw.current?.(pose)},[pose]);
  return <div ref={mount}/>;
}
