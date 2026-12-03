import { Linking, Platform } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { manipulateAsync, SaveFormat } from "expo-image-manipulator";

const SIZE = 256;

export type PhotoSource = "camera" | "library";

/** Thrown when the person refused access: the message says where to turn it on. */
export class PhotoAccessError extends Error {}

/** Asks for the camera or the gallery first; a refusal explains how to allow it in the phone's settings. */
async function askAccess(source: PhotoSource): Promise<void> {
  if (Platform.OS === "web") return;
  const perm =
    source === "camera" ? await ImagePicker.requestCameraPermissionsAsync() : await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (perm.granted) return;
  const what = source === "camera" ? "камере" : "галерее";
  if (!perm.canAskAgain) void Linking.openSettings();
  throw new PhotoAccessError(
    perm.canAskAgain
      ? `Нужен доступ к ${what}, чтобы поставить фото`
      : `Доступ к ${what} выключен. Включите его в настройках телефона: Uspeyka → Разрешения`,
  );
}

/**
 * Takes a photo or picks one from the gallery and turns it into the small square JPEG the
 * website stores (256×256, under 200 KB). Null when nothing was chosen.
 */
export async function pickAvatar(source: PhotoSource = "library"): Promise<string | null> {
  await askAccess(source);
  const options: ImagePicker.ImagePickerOptions = { mediaTypes: ["images"], allowsEditing: true, aspect: [1, 1], quality: 1 };
  const result =
    source === "camera" ? await ImagePicker.launchCameraAsync({ ...options, cameraType: ImagePicker.CameraType.front }) : await ImagePicker.launchImageLibraryAsync(options);
  if (result.canceled || !result.assets[0]) return null;
  const asset = result.assets[0];
  // Cut the middle square in case the picker did not crop (the browser version).
  const side = Math.min(asset.width, asset.height);
  const actions = [];
  if (side > 0 && asset.width !== asset.height) {
    actions.push({
      crop: { originX: Math.round((asset.width - side) / 2), originY: Math.round((asset.height - side) / 2), width: side, height: side },
    });
  }
  actions.push({ resize: { width: SIZE, height: SIZE } });
  const out = await manipulateAsync(asset.uri, actions, { compress: 0.82, format: SaveFormat.JPEG, base64: true });
  if (!out.base64) throw new Error("Не удалось прочитать фото — попробуйте другое");
  return `data:image/jpeg;base64,${out.base64}`;
}
