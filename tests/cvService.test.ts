
import { describe, it, expect } from 'vitest';
import { preprocessImage } from '../services/cvService';

describe('OpenCV Preprocessing Test', () => {
  it('이미지 전처리 후 base64 데이터 URL을 반환해야 함', async () => {
    // 가상의 아주 작은 1x1 픽셀 이미지 데이터
    const mockImage = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg==";
    
    // 이 테스트는 브라우저 환경(DOM/Canvas)이 필요하므로 
    // 실제 환경에서는 결과값이 존재하는지만 확인하는 식으로 작성합니다.
    const result = await preprocessImage(mockImage);
    
    expect(result).toBeDefined();
    expect(result).toContain('data:image/');
  });
});
