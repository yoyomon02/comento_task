# Image Processing Project

# Computer Vision 전처리 실습 프로젝트

## 1. 개요
Hugging Face의 Food101 데이터셋을 활용하여 이미지 분류 모델 학습을 위한 전처리 및 데이터 증강을 수행했습니다.

## 2. 전처리 과정
- **Resize**: 모든 이미지를 224x224 크기로 통일
- **Noise Reduction**: Gaussian Blur를 적용하여 노이즈 제거
- **Grayscale**: 연산 효율을 위해 흑백 이미지로 변환
- **Normalization**: 픽셀 값을 0~1 사이로 정규화 (코드 내 구현)

## 3. 데이터 증강 (Augmentation)
- **Flip**: 좌우 반전 적용
- **Rotation**: 15도 회전 적용

## 4. 이상치 탐지 (Outlier Detection)
- **밝기 기준**: 평균 밝기가 50 미만인 너무 어두운 이미지 필터링
- **크기 기준**: 원본 해상도가 200x200 미만인 작은 이미지 필터링