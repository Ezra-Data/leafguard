
import os
import json
import tensorflow as tf
from tensorflow.keras.applications import MobileNetV2
from tensorflow.keras.layers import Dense, GlobalAveragePooling2D, Dropout
from tensorflow.keras.models import Model
from tensorflow.keras.preprocessing.image import ImageDataGenerator
from tensorflow.keras.callbacks import ModelCheckpoint, EarlyStopping, ReduceLROnPlateau

TRAIN_DIR = 'D:/agritech/ml_training/dataset/train'
VALID_DIR = 'D:/agritech/ml_training/dataset/valid'
TEST_DIR  = 'D:/Plant_Disease_Detection/test'

print("=" * 60)
print("  LeafGuard - Model Training | Built by Ezra")
print("=" * 60)

for label, path in [("TRAIN", TRAIN_DIR), ("VALID", VALID_DIR), ("TEST", TEST_DIR)]:
    if os.path.exists(path):
        count = len(os.listdir(path))
        print(f"  OK  {label} folder found  ->  {count} items inside")
    else:
        print(f"  ERROR  {label} NOT FOUND: {path}")
        print("         Fix the path above and try again.")
        exit(1)

print()

IMG_SIZE   = 224
BATCH_SIZE = 16
EPOCHS     = 20

print("Loading dataset...")

train_gen = ImageDataGenerator(
    rescale=1./255,
    rotation_range=20,
    width_shift_range=0.2,
    height_shift_range=0.2,
    shear_range=0.2,
    zoom_range=0.2,
    horizontal_flip=True,
    fill_mode='nearest'
)

val_gen = ImageDataGenerator(rescale=1./255)

train_data = train_gen.flow_from_directory(
    TRAIN_DIR,
    target_size=(IMG_SIZE, IMG_SIZE),
    batch_size=BATCH_SIZE,
    class_mode='categorical'
)

val_data = val_gen.flow_from_directory(
    VALID_DIR,
    target_size=(IMG_SIZE, IMG_SIZE),
    batch_size=BATCH_SIZE,
    class_mode='categorical'
)

NUM_CLASSES = train_data.num_classes
print(f"  Classes detected  : {NUM_CLASSES}")
print(f"  Training images   : {train_data.samples}")
print(f"  Validation images : {val_data.samples}")
print()

print("Building MobileNetV2 model...")

base = MobileNetV2(
    weights='imagenet',
    include_top=False,
    input_shape=(IMG_SIZE, IMG_SIZE, 3)
)
base.trainable = False

x   = GlobalAveragePooling2D()(base.output)
x   = Dense(256, activation='relu')(x)
x   = Dropout(0.3)(x)
out = Dense(NUM_CLASSES, activation='softmax')(x)

model = Model(inputs=base.input, outputs=out)

model.compile(
    optimizer='adam',
    loss='categorical_crossentropy',
    metrics=['accuracy']
)

print("  Model built successfully")
print()

callbacks = [
    ModelCheckpoint(
        'best_model.h5',
        save_best_only=True,
        monitor='val_accuracy',
        verbose=1
    ),
    EarlyStopping(
        patience=5,
        restore_best_weights=True,
        verbose=1
    ),
    ReduceLROnPlateau(
        monitor='val_loss',
        factor=0.5,
        patience=3,
        verbose=1
    )
]

print("Phase 1: Training top layers (base frozen)...")
print("This may take 2-4 hours on CPU. Please be patient.")
print()

history = model.fit(
    train_data,
    epochs=EPOCHS,
    validation_data=val_data,
    callbacks=callbacks
)

val_acc = max(history.history['val_accuracy'])
print(f"Phase 1 complete! Best validation accuracy: {val_acc:.2%}")

print()
print("Phase 2: Fine-tuning last 30 layers...")

base.trainable = True
for layer in base.layers[:-30]:
    layer.trainable = False

model.compile(
    optimizer=tf.keras.optimizers.Adam(learning_rate=1e-5),
    loss='categorical_crossentropy',
    metrics=['accuracy']
)

model.fit(
    train_data,
    epochs=10,
    validation_data=val_data,
    callbacks=callbacks
)

model.save('plant_disease_model.h5')
print()
print("  Final model saved  ->  plant_disease_model.h5")

class_indices = train_data.class_indices
with open('class_names.json', 'w') as f:
    json.dump(class_indices, f, indent=2)

print("  Class names saved  ->  class_names.json")
print()
print("Training complete!")
print(f"  Total classes : {NUM_CLASSES}")
print("  Copy plant_disease_model.h5 and class_names.json into backend/app/ next.")
