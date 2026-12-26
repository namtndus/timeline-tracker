import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

const ZOOM_LEVELS = [0.5, 1, 2]; // 분당 픽셀
const HOURS = Array.from({ length: 24 }, (_, i) => i);

// 현재 시각을 "자정부터 몇 분째인지"로 변환
const getNowMin = () => {
  const d = new Date();
  return d.getHours() * 60 + d.getMinutes();
};

type Block = { id: string; title: string; startMin: number; endMin: number; color: string };

// 임시 데이터 (분 단위: 9시 = 9 * 60)
const blocks: Block[] = [
  { id: "1", title: "공부", startMin: 9 * 60, endMin: 11 * 60 + 30, color: "#7C9EFF" },
  { id: "2", title: "점심", startMin: 12 * 60, endMin: 13 * 60, color: "#FFB86B" },
  { id: "3", title: "프로젝트", startMin: 14 * 60, endMin: 17 * 60, color: "#6BCB9B" },
];

export default function Index() {
  const [zoomIdx, setZoomIdx] = useState(1); // 기본: 1px/분
const pxPerMin = ZOOM_LEVELS[zoomIdx];
  const [nowMin, setNowMin] = useState(getNowMin());

  useEffect(() => {
    const id = setInterval(() => setNowMin(getNowMin()), 30_000); // 30초마다 갱신
    return () => clearInterval(id);
  }, []);
  return (
    <View style={{ flex: 1}}>
      <ScrollView>
        <View style={{ height: 24 * 60 * pxPerMin, marginTop: 60 }}>
          {/* 시간 눈금 */}
          {HOURS.map((h) => (
            <View key={h} style={[styles.hourRow, { top: h * 60 * pxPerMin }]}>
              <Text style={styles.hourLabel}>{String(h).padStart(2, "0")}:00</Text>
              <View style={styles.line} />
            </View>
          ))}

          {/* 활동 블록 */}
          {blocks.map((b) => (
            <View
              key={b.id}
              style={[
                styles.block,
                {
                  top: b.startMin * pxPerMin,
                  height: Math.max(20, (b.endMin - b.startMin) * pxPerMin),
                  backgroundColor: b.color,
                },
              ]}
            >
              <Text style={styles.blockText}>{b.title}</Text>
            </View>
          ))}
          {/* 현재 시간선 */}
          <View
            pointerEvents="none"
            style={[styles.nowRow, { top: nowMin * pxPerMin - 4 }]}
          >
            <View style={styles.nowDot} />
            <View style={styles.nowLine} />
          </View>
          </View>
      </ScrollView>
      <View style={styles.zoomBox}>
      <Text
        style={styles.zoomBtn}
        onPress={() => setZoomIdx((i) => Math.min(i + 1, ZOOM_LEVELS.length - 1))}
      >
        ＋
      </Text>
      <Text
        style={styles.zoomBtn}
        onPress={() => setZoomIdx((i) => Math.max(i - 1, 0))}
      >
        －
      </Text>
    </View>
    </View>
  );
}

const styles = StyleSheet.create({
  hourRow: { position: "absolute", left: 0, right: 0, flexDirection: "row", alignItems: "center" },
  hourLabel: { width: 56, textAlign: "right", paddingRight: 8, color: "#888", fontSize: 12 },
  line: { flex: 1, height: 1, backgroundColor: "#E5E5E5" },
  block: { position: "absolute", left: 64, right: 16, borderRadius: 8, padding: 8 },
  blockText: { color: "#fff", fontWeight: "600" },
  nowRow: { position: "absolute", left: 56, right: 0, height: 8, flexDirection: "row", alignItems: "center" },
  nowDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: "#FF3B30" },
  nowLine: { flex: 1, height: 2, backgroundColor: "#FF3B30" },
  zoomBox: { position: "absolute", right: 16, bottom: 32, backgroundColor: "#fff", borderRadius: 12, elevation: 4, shadowOpacity: 0.15, shadowRadius: 6 },
zoomBtn: { fontSize: 22, paddingHorizontal: 16, paddingVertical: 10, textAlign: "center" },
});