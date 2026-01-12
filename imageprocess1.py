from datasets import load_dataset

# 데이터셋 로드 (데이터가 크므로 처음 실행 시 시간이 걸릴 수 있습니다)
dataset = load_dataset("ethz/food101", split='train', streaming=True) # streaming=True는 메모리 절약용

# 샘플 데이터 확인
sample = next(iter(dataset))
image = sample['image'] # PIL Image 객체
label = sample['label']

print(f"Label: {label}")