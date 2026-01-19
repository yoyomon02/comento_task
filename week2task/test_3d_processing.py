import pytest
import numpy as np
import cv2
import os

def test_image_to_3d_logic():
    # 1. 테스트용 데이터 준비 (파일 없이 메모리상에서 생성)
    test_img = np.zeros((100, 100, 3), dtype=np.uint8)
    test_img[25:75, 25:75] = 255  # 중앙에 밝은 사각형
    
    # 2. 전처리 및 변환 로직 (함수화해서 테스트하는 것이 좋음)
    gray = cv2.cvtColor(test_img, cv2.COLOR_BGR2GRAY)
    h, w = gray.shape
    X, Y = np.meshgrid(np.arange(w), np.arange(h))
    Z = gray.astype(np.float32)
    points_3d = np.dstack((X, Y, Z))
    
    # 3. 검증 (Assertion)
    assert points_3d.shape == (100, 100, 3)  # 출력 크기 확인
    assert points_3d[50, 50, 2] == 255       # 중앙 밝기(Z축) 확인
    assert points_3d[0, 0, 2] == 0           # 가장자리 어두움(Z축) 확인

# 터미널 실행: pytest test_3d_processing.py