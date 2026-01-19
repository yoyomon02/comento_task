import cv2
import numpy as np

def generate_depth_map(img_left, img_right):
    """
    두 장의 스테레오 이미지를 받아 Disparity Map(시차 맵)을 생성합니다.
    """
    # 1. 그레이스케일 변환
    gray_left = cv2.cvtColor(img_left, cv2.COLOR_BGR2GRAY)
    gray_right = cv2.cvtColor(img_right, cv2.COLOR_BGR2GRAY)

    # 2. StereoBM 알고리즘 설정 (시차 계산 도구)
    stereo = cv2.StereoBM_create(numDisparities=16, blockSize=15)

    # 3. 시차(Disparity) 계산
    disparity = stereo.compute(gray_left, gray_right)

    # 4. 시각화를 위해 0~255로 정규화
    depth_map = cv2.normalize(disparity, None, alpha=0, beta=255, 
                              norm_type=cv2.NORM_MINMAX, dtype=cv2.CV_8U)
    
    return depth_map

def convert_2d_to_3d(depth_map):
    """
    Depth Map을 기반으로 3D 포인트 클라우드 데이터를 생성합니다.
    """
    h, w = depth_map.shape
    # 간단한 3D 좌표 변환 (x, y, depth)
    indices = np.indices((h, w), dtype=np.float32)
    x = indices[1]
    y = indices[0]
    z = depth_map.astype(np.float32)
    
    # (H, W, 3) 형태의 포인트 클라우드 데이터 생성
    point_cloud = np.stack((x, y, z), axis=-1)
    return point_cloud