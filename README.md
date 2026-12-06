# Bozhao Li — Personal Robotics Portfolio

Live site: [wee733.github.io](https://wee733.github.io/) (English default; append `?lang=zh` to open directly in Chinese).

## Featured Sections

1. **Flagship Systems**
   - **QRLand**: Coupled quadrotor–gimbal agile visual landing on static, tilted, and moving UGV decks (real-world flight demonstrations, hardware overview, and trajectory figures; double-blind safe).
   - **ARX R5A / B2+ARX Door Opening**: 24-station 3DGS reconstructed arena, Soft-Forked AutoData SkillGen + cuRobo data factory, and closed-loop ACT evaluation (8/10 on unseen stations).
   - **Unitree B2 + ARX R5A Whole-Body Control**: 18-DoF RL, contract-locked ONNX Sim2Sim2Real (`Isaac Lab 3.0 → MuJoCo → C++ Real`), FAST-LIVO2 corridor drift correction, and Nvblox/Nav2 inspection.
   - **Real2Sim Reconstruction**: RealSense D455 & monocular iPhone NuRec / 3DGUT pipelines feeding Isaac Sim.
2. **Open-Source Robotics Stack**: 10 public repositories covering JetPack 7 MIPI CSI, Isaac ROS 5 CUDA IPC camera & multi-scale AprilTag, C++17 C-20D gimbal driver, ROS 2 ↔ Eclipse Zenoh 1.8 bridge, Isaac Sim workspaces, and system identification.
3. **Dynamics & Sim-Ready Engineering**: ARX R5 actuator identification, PX4 ROS 2 frequency-sweep identification, and CAD-to-USD closed-loop docking station.
4. **Research Manuscripts & Demonstrations**.

## Local Preview

Static HTML/CSS/JS with zero build steps. Serve the repository root:

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/` (English) or `http://127.0.0.1:8000/?lang=zh` (Chinese).
