# Unity ↔ Unreal Engine Camera FOV Converter

一个零依赖的静态网页工具，用于在 Unity 与 Unreal Engine 的相机 FOV 之间转换。

## 背景

- Unity `Camera.fieldOfView` 默认表示垂直 FOV。
- Unreal Engine Camera FOV 默认表示水平 FOV。
- 两者转换需要知道画面宽高比 `aspect = width / height`。

## 公式

```text
horizontal = 2 * atan(tan(vertical / 2) * aspect)
vertical   = 2 * atan(tan(horizontal / 2) / aspect)
```

输入和输出是角度；计算时需要转换为弧度。

## 使用

直接用浏览器打开 `index.html` 即可。

默认示例：Unity 垂直 FOV `60°`，宽高比 `16:9`，转换后的 Unreal 水平 FOV 约为 `91.49°`。
