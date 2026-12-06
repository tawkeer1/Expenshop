import { getExpenseSummary, subscribeShoppingList } from "@/app/models/shoppinglist";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useEffect, useState } from "react";
import Ionicons from "@expo/vector-icons/build/Ionicons";
import { Pressable, StyleSheet } from "react-native";
import AddPanel from "../addpanel";

export default function HomeScreen() {
  const [summary, setSummary] = useState(() => getExpenseSummary());
  const [showSummary, setShowSummary] = useState(false);

  useEffect(() => {
    setSummary(getExpenseSummary());

    const unsubscribe = subscribeShoppingList(() => {
      setSummary(getExpenseSummary());
    });

    return unsubscribe;
  }, []);

  return (
    <ThemedView style={styles.mainContainer}>
      <ThemedView style={styles.summaryContainer}>
        <Pressable onPress={() => setShowSummary((visible) => !visible)} accessibilityLabel={showSummary ? "Hide expense summary" : "Show expense summary"} style={styles.summaryToggle} hitSlop={8}>
          <Ionicons name={showSummary ? "eye-off-outline" : "eye-outline"} size={22} color="#cbd5e1" />
        </Pressable>
        <ThemedView style={styles.summaryGrid}>
          <ThemedView style={styles.summaryCard}>
            <ThemedText style={styles.summaryLabel}>Today</ThemedText>
            <ThemedText style={styles.amount}>{showSummary ? `₹${summary.dailyTotal.toFixed(1)}` : "₹••••"}</ThemedText>
          </ThemedView>
          <ThemedView style={styles.summaryCard}>
            <ThemedText style={styles.summaryLabel}>This month</ThemedText>
            <ThemedText style={styles.amount}>{showSummary ? `₹${summary.monthlyTotal.toFixed(1)}` : "₹••••"}</ThemedText>
          </ThemedView>
          <ThemedView style={styles.summaryCard}>
            <ThemedText style={styles.summaryLabel}>This year</ThemedText>
            <ThemedText style={styles.amount}>{showSummary ? `₹${summary.yearlyTotal.toFixed(1)}` : "₹••••"}</ThemedText>
          </ThemedView>
        </ThemedView>
      </ThemedView>

      <AddPanel />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    height: "100%",
    width: "100%",
  },
  summaryContainer: {
    position: "absolute",
    top: "auto",
    width: "100%",
    paddingHorizontal: 18,
    alignItems: "center",
  },
  summaryGrid: {
    flexDirection: "row",
    gap: 12,
    width: "100%",
    marginBottom: 12,
  },
  summaryToggle: {
    alignSelf: "flex-end",
    padding: 8,
    marginBottom: 4,
  },
  summaryCard: {
    flex: 1,
    borderRadius: 16,
    padding: 14,
    backgroundColor: "#111827",
    alignItems: "center",
    justifyContent: "center",
  },
  summaryLabel: {
    fontSize: 13,
    color: "#cbd5e1",
    marginBottom: 6,
  },
  amount: {
    fontSize: 18,
    fontWeight: "800",
    color: "white",
  },
  quickAdd: {
    marginTop: 6,
    backgroundColor: "#2563eb",
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 14,
  },
  quickAddText: {
    color: "white",
    fontWeight: "700",
  },
});
