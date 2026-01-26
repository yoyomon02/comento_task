from ultralytics import YOLO
import os
# YOLOv8 모델 로드
model = YOLO("yolov8n.pt")

from roboflow import Roboflow 

rf = Roboflow(api_key="Y2GBz6KIvT8LkKtFIPqm")
project = rf.workspace("comentocvtask").project("person-car-dog-bicycle-t4cdl")
version = project.version(1)
dataset = version.download("yolov8", location = "./w3/test/test_data")

model.train(data="w3/test/test_data/data.yaml",
             epochs=30, 
             imgsz=640, 
             project = os.path.abspath("w3/test/test_output") ,
             workers = 0
             )