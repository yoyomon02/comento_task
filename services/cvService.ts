
// Image preprocessing service using OpenCV.js
declare const cv: any;

export const preprocessImage = (imageSrc: string): Promise<string> => {
  return new Promise((resolve, reject) => {
    // Check if cv is available
    if (typeof cv === 'undefined' || !cv.imread) {
      console.warn("OpenCV.js not loaded yet, skipping preprocessing.");
      return resolve(imageSrc);
    }

    const img = new Image();
    img.src = imageSrc;
    img.onload = () => {
      try {
        // 1. 이미지를 OpenCV 객체로 로드
        const src = cv.imread(img);
        const dst = new cv.Mat();

        // 2. 그레이스케일 변환 (색상 정보를 버리고 텍스트 윤곽 강조)
        cv.cvtColor(src, dst, cv.COLOR_RGBA2GRAY, 0);

        // 3. 적응형 이진화 (Adaptive Thresholding)
        // 조명이 불균형한 영수증도 글자가 선명하게 보이게 함
        cv.adaptiveThreshold(dst, dst, 255, cv.ADAPTIVE_THRESH_GAUSSIAN_C, cv.THRESH_BINARY, 11, 2);

        // 4. 결과물을 Canvas에 그려서 데이터 URL로 변환
        const canvas = document.createElement('canvas');
        cv.imshow(canvas, dst);
        const processedDataUrl = canvas.toDataURL('image/jpeg');

        // 5. 메모리 해제
        src.delete();
        dst.delete();

        resolve(processedDataUrl);
      } catch (error) {
        console.error("OpenCV processing failed:", error);
        resolve(imageSrc); // 실패 시 원본 이미지라도 반환
      }
    };
    img.onerror = (err) => {
      console.error("Image loading failed for preprocessing:", err);
      reject(err);
    };
  });
};
