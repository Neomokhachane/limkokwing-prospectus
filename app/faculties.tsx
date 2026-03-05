import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  Image,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Menu from "./components/Menu";
import MenuButton from "./components/MenuButton";

const { width } = Dimensions.get("window");

interface Faculty {
  name: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: [string, string];
  image: string;
  description: string;
  courseCount: number;
}

const faculties: Faculty[] = [
  {
    name: "Faculty of Design Innovation",
    icon: "color-palette",
    color: ["#FF416C", "#FF4B2B"] as [string, string],
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800",
    description: "Creative Advertising, Graphic Design, Fashion Design",
    courseCount: 3,
  },
  {
    name: "Faculty of Communication, Media and Broadcasting",
    icon: "videocam",
    color: ["#00B4DB", "#0083B0"] as [string, string],
    image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800",
    description: "Journalism, Film, PR, Broadcasting",
    courseCount: 6,
  },
  {
    name: "Faculty of Architecture and the Built Environment",
    icon: "business",
    color: ["#2C3E50", "#3498DB"] as [string, string],
    image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=800",
    description: "Architectural Technology",
    courseCount: 1,
  },
  {
    name: "Faculty of Business and Globalization",
    icon: "globe",
    color: ["#F7971E", "#FFD200"] as [string, string],
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800",
    description: "International Business, Entrepreneurship, HR",
    courseCount: 6,
  },
  {
    name: "Faculty of Creativity in Tourism and Hospitality",
    icon: "restaurant",
    color: ["#16A085", "#27AE60"] as [string, string],
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800",
    description: "Hotel Management, Events, Tourism",
    courseCount: 4,
  },
  {
    name: "Faculty of Information and Communication Technology",
    icon: "desktop",
    color: ["#6C5B7B", "#C06C84"] as [string, string],
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800",
    description: "Software Engineering, IT, Business IT",
    courseCount: 6,
  },
];

export default function FacultiesScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [filteredFaculties, setFilteredFaculties] = useState(faculties);
  const [menuVisible, setMenuVisible] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);

  useEffect(() => {
    if (searchQuery.trim() === "") {
      setFilteredFaculties(faculties);
    } else {
      const query = searchQuery.toLowerCase();
      const filtered = faculties.filter(
        (faculty) =>
          faculty.name.toLowerCase().includes(query) ||
          faculty.description.toLowerCase().includes(query),
      );
      setFilteredFaculties(filtered);
    }
  }, [searchQuery]);

  const handleFacultyPress = (facultyName: string) => {
    router.push({
      pathname: "/courses",
      params: { faculty: facultyName },
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#0A1E3C" />

      {/* Simple Background */}
      <LinearGradient
        colors={["#0A1E3C", "#1A2F4F"]}
        style={StyleSheet.absoluteFill}
      />

      {/* Header with Menu Button */}
      <View style={styles.header}>
        <MenuButton onPress={() => setMenuVisible(true)} />

        <Text style={styles.headerTitle}>Faculties</Text>

        <TouchableOpacity
          style={styles.searchButton}
          onPress={() => setShowSearch(!showSearch)}
        >
          <Ionicons
            name={showSearch ? "close" : "search"}
            size={22}
            color="#fff"
          />
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      {showSearch && (
        <Animated.View style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <Ionicons name="search" size={18} color="#999" />
            <TextInput
              style={styles.searchInput}
              placeholder="Search faculties..."
              placeholderTextColor="#999"
              value={searchQuery}
              onChangeText={setSearchQuery}
              autoFocus
            />
          </View>
        </Animated.View>
      )}

      {/* Results Count */}
      {searchQuery !== "" && (
        <Text style={styles.resultsText}>
          {filteredFaculties.length} faculty
          {filteredFaculties.length !== 1 ? "ies" : "y"} found
        </Text>
      )}

      {/* Faculty List */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {filteredFaculties.map((faculty, index) => (
          <Animated.View
            key={index}
            style={[
              styles.cardContainer,
              {
                opacity: fadeAnim,
                transform: [
                  {
                    translateY: fadeAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [50, 0],
                    }),
                  },
                ],
              },
            ]}
          >
            <TouchableOpacity
              activeOpacity={0.9}
              onPress={() => handleFacultyPress(faculty.name)}
              style={styles.cardTouchable}
            >
              <Image source={{ uri: faculty.image }} style={styles.cardImage} />
              <LinearGradient
                colors={["transparent", "rgba(0,0,0,0.85)"] as [string, string]}
                style={styles.cardGradient}
              />

              <View style={styles.cardContent}>
                <View style={styles.cardHeader}>
                  <LinearGradient
                    colors={faculty.color}
                    style={styles.iconContainer}
                  >
                    <Ionicons name={faculty.icon} size={24} color="#fff" />
                  </LinearGradient>
                  <View style={styles.titleContainer}>
                    <Text style={styles.facultyName} numberOfLines={2}>
                      {faculty.name}
                    </Text>
                    <Text style={styles.facultyDescription} numberOfLines={1}>
                      {faculty.description}
                    </Text>
                  </View>
                </View>

                <View style={styles.courseCountBadge}>
                  <Ionicons name="school" size={14} color="#FFD700" />
                  <Text style={styles.courseCountText}>
                    {faculty.courseCount}{" "}
                    {faculty.courseCount === 1 ? "Course" : "Courses"}
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          </Animated.View>
        ))}
      </ScrollView>

      {/* Menu */}
      <Menu visible={menuVisible} onClose={() => setMenuVisible(false)} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#0A1E3C",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 50,
    paddingBottom: 12,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
  },
  searchButton: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: "rgba(255,255,255,0.1)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#FFD700",
  },
  searchContainer: {
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 25,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    marginLeft: 8,
    color: "#333",
  },
  resultsText: {
    color: "#FFD700",
    fontSize: 12,
    marginLeft: 16,
    marginBottom: 8,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingTop: 0,
  },
  cardContainer: {
    width: "100%",
    height: 200,
    marginBottom: 16,
    borderRadius: 16,
    overflow: "hidden",
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  cardTouchable: {
    flex: 1,
  },
  cardImage: {
    width: "100%",
    height: "100%",
    position: "absolute",
  },
  cardGradient: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  cardContent: {
    flex: 1,
    justifyContent: "space-between",
    padding: 16,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  titleContainer: {
    flex: 1,
  },
  facultyName: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 4,
  },
  facultyDescription: {
    fontSize: 13,
    color: "rgba(255,255,255,0.9)",
  },
  courseCountBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    alignSelf: "flex-start",
    gap: 6,
  },
  courseCountText: {
    color: "#FFD700",
    fontSize: 12,
    fontWeight: "600",
  },
});
