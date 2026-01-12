import cv2
import numpy as np
import os
from datasets import load_dataset

# 결과물을 저장할 폴더 생성
os.makedirs("preprocessed_samples", exist_ok=True)

def is_outlier(img_gray):
    """심화 문제: 이상치 탐지 알고리즘"""
    # 1. 너무 어두운 이미지 제거 (평균 밝기 50 미만)
    avg_brightness = np.mean(img_gray)
    if avg_brightness < 50:
        return True, f"Too Dark ({avg_brightness:.2f})"
    
    # 2. 너무 작은 이미지 제거 (200x200 미만)
    h, w = img_gray.shape
    if h < 200 or w < 200:
        return True, f"Too Small ({w}x{h})"
    
    return False, None

def run_advanced_preprocessing():
    print("데이터셋 로드 및 심화 전처리 시작...")
    dataset = load_dataset("ethz/food101", split='train', streaming=True)
    
    count = 0
    for i, sample in enumerate(dataset):
        if count >= 5: break # 5장만 수집
        
        # 1. 이미지 로드 및 기초 변환
        img_pil = sample['image']
        img_bgr = cv2.cvtColor(np.array(img_pil), cv2.COLOR_RGB2BGR)
        img_gray = cv2.cvtColor(img_bgr, cv2.COLOR_BGR2GRAY)

        # 2. 이상치 탐지 수행
        outlier, reason = is_outlier(img_gray)
        if outlier:
            print(f"샘플 {i} 제외 사유: {reason}")
            continue

        # 3. 크기 조정 (224x224) 및 노이즈 제거
        resized = cv2.resize(img_bgr, (224, 224))
        blurred = cv2.GaussianBlur(resized, (5, 5), 0)

        # 4. 데이터 증강 (Data Augmentation)
        # (1) 좌우 반전
        flipped = cv2.flip(blurred, 1)
        # (2) 회전 (15도)
        matrix = cv2.getRotationMatrix2D((112, 112), 15, 1.0)
        rotated = cv2.warpAffine(flipped, matrix, (224, 224))

        # 5. 최종 결과 저장 (Grayscale로 저장)
        final_result = cv2.cvtColor(rotated, cv2.COLOR_BGR2GRAY)
        save_path = f"preprocessed_samples/sample_{count}.jpg"
        cv2.imwrite(save_path, final_result)
        
        print(f"샘플 {count} 저장 완료: {save_path}")
        count += 1

if __name__ == "__main__":
    run_advanced_preprocessing()