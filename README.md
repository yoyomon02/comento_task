# Image Processing Project

## 1. 프로젝트 개요
본 프로젝트는 YOLOv8 기반 객체 탐지 모델을 학습하고,
OpenCV 및 Matplotlib을 활용하여 탐지 결과와 성능을 시각화하는 것을 목표로 한다.

- 사용 모델: YOLOv8 (Ultralytics)
- 주요 기술: PyTorch, OpenCV, Matplotlib
- 객체 클래스: bicycle, car, dog, person

---

## 2. 데이터셋
- Roboflow 공개 데이터셋 활용
- 총 이미지 수: 약 5,000장
- 데이터 구조:
※ 데이터 및 가중치 파일은 용량 문제로 GitHub에 포함하지 않음

---

## 3. 학습 방법
```bash
pip install ultralytics opencv-python matplotlib

from ultralytics import YOLO
model = YOLO("yolov8n.pt")
model.train(data="data.yaml", epochs=30, imgsz=640)

```
<img width="2250" height="1500" alt="BoxPR_curve" src="https://github.com/user-attachments/assets/c1b13c32-e596-438e-8419-f0502a9875fc" />

<img width="640" height="512" alt="Unknown-3" src="https://github.com/user-attachments/assets/34514247-ada4-4091-81c0-64d324f7c8b1" />

<img width="630" height="470" alt="Unknown" src="https://github.com/user-attachments/assets/4714ba73-9763-43db-afef-9487acd18200" />

4. 결과 평가
Precision, Recall, mAP50, mAP50-95 계산
클래스별 AP 시각화
Confidence threshold 변화에 따른 탐지 결과 비교

5. 결과 시각화
OpenCV bounding box 시각화
낮은 confidence 영역에서 객체 후보 분석 수행

6. 실행 환경
Google Colab (GPU)

