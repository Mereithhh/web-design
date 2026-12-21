# HTML 动画逐帧导出

仅在需要视频时使用。下面假设有能控制浏览器的工具、FFmpeg 和可调整的动画源码。

1. 让页面提供 `renderFrame(t)`，时间以秒计。等字体、图片和数据就绪，固定画面尺寸并隐藏播放控件。把模拟的初始条件和随机种子固定下来。
2. 对每一帧依次调用 `renderFrame(i / fps)`。等待这一帧绘制结束后捕获 PNG。只有单层画布时可直接导出画布，带文字叠层时截整个区域。把 PNG 按帧顺序写入编码器的标准输入，遵守管道背压。
3. 如有程序合成音频，用 `OfflineAudioContext` 在同一时间基准下调度声部，导出 PCM WAV。延长尾音时补足最后的静画帧，以免被裁掉。
4. 例如从每秒 60 帧的 PNG 流生成有声视频时，可将下方命令作为管道接收端。没有声音时删去 `-i audio.wav` 与音频编码项，改用 `-an` 并移除 `-shortest`。

```sh
ffmpeg -n -f image2pipe -vcodec png -framerate 60 -i - -i audio.wav \
  -vf "scale=trunc(iw/2)*2:trunc(ih/2)*2" \
  -c:v libx264 -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k \
  -movflags +faststart -shortest output.mp4
```

用 `ffprobe` 检查时长、帧率和音轨，再看开头、中段、快速运动与结尾，留心黑帧、跳变、音画错位和意外出现的控件。
