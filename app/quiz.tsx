import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Menu from "./components/Menu";
import MenuButton from "./components/MenuButton";

const { width } = Dimensions.get("window");

interface Question {
  id: number;
  question: string;
  options: string[];
  icon: keyof typeof Ionicons.glyphMap;
  color: [string, string];
  facultyMapping: number[];
}

interface FacultyResult {
  name: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: [string, string];
  description: string;
  careerPaths: string[];
  courseCount: number;
}

export default function QuizScreen() {
  const router = useRouter();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [scores, setScores] = useState<number[]>([0, 0, 0, 0, 0, 0]);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showAllFaculties, setShowAllFaculties] = useState(false);
  const [menuVisible, setMenuVisible] = useState(false);
  const scrollViewRef = useRef<ScrollView>(null);

  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(0)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.95)).current;

  const questions: Question[] = [
    {
      id: 1,
      question: "What activities make you lose track of time?",
      options: [
        "Sketching, painting, or creating art",
        "Watching films or creating videos",
        "Designing buildings or spaces",
        "Planning events or leading teams",
        "Exploring new places and cultures",
        "Coding or building computers",
      ],
      icon: "rocket",
      color: ["#FF6B6B", "#FF8E8E"] as [string, string],
      facultyMapping: [0, 1, 2, 3, 4, 5],
    },
    {
      id: 2,
      question: "What's your dream workplace?",
      options: [
        "A creative design studio",
        "A TV or film production house",
        "An architecture firm",
        "A multinational corporation",
        "A luxury hotel or resort",
        "A innovative tech company",
      ],
      icon: "business",
      color: ["#4ECDC4", "#6EE7E7"] as [string, string],
      facultyMapping: [0, 1, 2, 3, 4, 5],
    },
    {
      id: 3,
      question: "How do you prefer to solve problems?",
      options: [
        "Through visual creativity",
        "By communicating ideas",
        "With structural planning",
        "Through strategic thinking",
        "By creating experiences",
        "With logical analysis",
      ],
      icon: "bulb",
      color: ["#F9CA24", "#F6E58D"] as [string, string],
      facultyMapping: [0, 1, 2, 3, 4, 5],
    },
    {
      id: 4,
      question: "What's your natural talent?",
      options: [
        "Seeing beauty in everything",
        "Telling compelling stories",
        "Understanding how things fit together",
        "Negotiating and persuading",
        "Making people feel welcome",
        "Fixing technical problems",
      ],
      icon: "flash",
      color: ["#A3CB38", "#C4E538"] as [string, string],
      facultyMapping: [0, 1, 2, 3, 4, 5],
    },
    {
      id: 5,
      question: "Pick your ideal weekend:",
      options: [
        "Visiting art galleries and museums",
        "Movie marathon or making videos",
        "Exploring architectural landmarks",
        "Networking at business events",
        "Traveling to new destinations",
        "Building apps or gaming",
      ],
      icon: "calendar",
      color: ["#FF9F43", "#FFB347"] as [string, string],
      facultyMapping: [0, 1, 2, 3, 4, 5],
    },
  ];

  const faculties: FacultyResult[] = [
    {
      name: "Faculty of Design Innovation",
      icon: "color-palette",
      color: ["#FF6B6B", "#FF8E8E"] as [string, string],
      description:
        "You have a creative eye and love visual expression! Design is your calling.",
      careerPaths: [
        "Creative Director",
        "Graphic Designer",
        "Fashion Designer",
        "Advertising Art Director",
        "UX/UI Designer",
        "Brand Identity Designer",
      ],
      courseCount: 3,
    },
    {
      name: "Faculty of Communication, Media and Broadcasting",
      icon: "videocam",
      color: ["#4ECDC4", "#6EE7E7"] as [string, string],
      description:
        "You're a natural storyteller who loves connecting with audiences!",
      careerPaths: [
        "Journalist",
        "Film Director",
        "PR Specialist",
        "News Anchor",
        "Content Creator",
        "Broadcast Producer",
      ],
      courseCount: 6,
    },
    {
      name: "Faculty of Architecture and the Built Environment",
      icon: "business",
      color: ["#95A5A6", "#BDC3C7"] as [string, string],
      description:
        "You see the world differently and love creating inspiring spaces!",
      careerPaths: [
        "Architect",
        "Urban Planner",
        "Interior Designer",
        "Construction Manager",
        "Landscape Architect",
        "Sustainable Design Consultant",
      ],
      courseCount: 1,
    },
    {
      name: "Faculty of Business and Globalization",
      icon: "globe",
      color: ["#F9CA24", "#F6E58D"] as [string, string],
      description:
        "You're a natural leader with a head for business and strategy!",
      careerPaths: [
        "Business Consultant",
        "Entrepreneur",
        "HR Manager",
        "Marketing Director",
        "International Trade Specialist",
        "Financial Analyst",
      ],
      courseCount: 6,
    },
    {
      name: "Faculty of Creativity in Tourism and Hospitality",
      icon: "restaurant",
      color: ["#FF9F43", "#FFB347"] as [string, string],
      description: "You love creating memorable experiences for people!",
      careerPaths: [
        "Hotel Manager",
        "Event Planner",
        "Tourism Director",
        "Travel Consultant",
        "Resort Manager",
        "Restaurant Manager",
      ],
      courseCount: 4,
    },
    {
      name: "Faculty of Information and Communication Technology",
      icon: "desktop",
      color: ["#5D9B9B", "#7FB3B3"] as [string, string],
      description:
        "You're a problem solver who loves technology and innovation!",
      careerPaths: [
        "Software Engineer",
        "IT Consultant",
        "Data Scientist",
        "Cybersecurity Expert",
        "Network Administrator",
        "AI/Machine Learning Specialist",
      ],
      courseCount: 6,
    },
  ];

  useEffect(() => {
    Animated.timing(progressAnim, {
      toValue: (currentQuestion + 1) / questions.length,
      duration: 500,
      useNativeDriver: false,
    }).start();

    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 8,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start();

    // Scroll to top when question changes
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollTo({ y: 0, animated: true });
    }
  }, [currentQuestion, fadeAnim, scaleAnim, progressAnim, questions.length]);

  const handleOptionSelect = (optionIndex: number) => {
    setSelectedOption(optionIndex);

    Animated.timing(slideAnim, {
      toValue: -width,
      duration: 300,
      useNativeDriver: true,
    }).start(() => {
      const facultyIndex =
        questions[currentQuestion].facultyMapping[optionIndex];
      const newScores = [...scores];
      newScores[facultyIndex] += 1;
      setScores(newScores);

      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedOption(null);
        slideAnim.setValue(width);
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }).start();
      } else {
        setShowResult(true);
      }
    });
  };

  const getTopFaculties = (): FacultyResult[] => {
    const facultyScores = faculties.map((faculty, index) => ({
      faculty,
      score: scores[index],
      index,
    }));

    const sorted = facultyScores.sort((a, b) => b.score - a.score);
    const highestScore = sorted[0].score;
    const topFaculties = sorted
      .filter((item) => item.score === highestScore)
      .map((item) => item.faculty);

    return topFaculties;
  };

  const getScorePercentage = (score: number): number => {
    return (score / questions.length) * 100;
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setScores([0, 0, 0, 0, 0, 0]);
    setShowResult(false);
    setSelectedOption(null);
    setShowAllFaculties(false);
    slideAnim.setValue(0);
  };

  const viewFacultyCourses = (facultyName: string) => {
    router.push({
      pathname: "/courses",
      params: { faculty: facultyName },
    });
  };

  if (showResult) {
    const topFaculties = getTopFaculties();
    const sortedFaculties = faculties
      .map((faculty, index) => ({
        faculty,
        score: scores[index],
        percentage: getScorePercentage(scores[index]),
      }))
      .sort((a, b) => b.score - a.score);

    return (
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="light-content" backgroundColor="#0A1E3C" />

        <LinearGradient
          colors={["#0A1E3C", "#1A2F4F"] as [string, string]}
          style={styles.resultHeader}
        >
          <MenuButton onPress={() => setMenuVisible(true)} />
          <Text style={styles.resultHeaderTitle}>Your Results!</Text>
        </LinearGradient>

        <ScrollView
          style={styles.resultScrollView}
          contentContainerStyle={styles.resultScrollContent}
          showsVerticalScrollIndicator={false}
        >
          <Animated.View
            style={[
              styles.resultCard,
              {
                transform: [{ scale: scaleAnim }],
                opacity: fadeAnim,
              },
            ]}
          >
            <Text style={styles.congratsText}>✨ Based on your answers ✨</Text>

            <Text style={styles.topMatchTitle}>
              {topFaculties.length === 1
                ? "Your Best Match:"
                : "Your Best Matches:"}
            </Text>

            {topFaculties.map((faculty, index) => (
              <TouchableOpacity
                key={index}
                style={styles.topMatchContainer}
                onPress={() => viewFacultyCourses(faculty.name)}
                activeOpacity={0.7}
              >
                <LinearGradient
                  colors={faculty.color}
                  style={styles.topMatchIcon}
                >
                  <Ionicons name={faculty.icon} size={40} color="#fff" />
                </LinearGradient>
                <View style={styles.topMatchTextContainer}>
                  <Text style={styles.topMatchName}>{faculty.name}</Text>
                  <Text style={styles.topMatchDescription}>
                    {faculty.description}
                  </Text>
                  <View style={styles.courseCountBadge}>
                    <Text style={styles.courseCountText}>
                      {faculty.courseCount} Courses
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}

            <TouchableOpacity
              style={styles.toggleButton}
              onPress={() => setShowAllFaculties(!showAllFaculties)}
            >
              <Text style={styles.toggleButtonText}>
                {showAllFaculties ? "Hide Details" : "See All Faculty Matches"}
              </Text>
              <Ionicons
                name={showAllFaculties ? "chevron-up" : "chevron-down"}
                size={20}
                color="#0A1E3C"
              />
            </TouchableOpacity>

            {showAllFaculties && (
              <View style={styles.allFacultiesContainer}>
                {sortedFaculties.map((item, index) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.facultyScoreCard}
                    onPress={() => viewFacultyCourses(item.faculty.name)}
                    activeOpacity={0.7}
                  >
                    <LinearGradient
                      colors={item.faculty.color}
                      style={styles.facultyScoreIcon}
                    >
                      <Ionicons
                        name={item.faculty.icon}
                        size={24}
                        color="#fff"
                      />
                    </LinearGradient>
                    <View style={styles.facultyScoreInfo}>
                      <Text style={styles.facultyScoreName}>
                        {item.faculty.name}
                      </Text>
                      <View style={styles.scoreBarContainer}>
                        <View style={styles.scoreBarBackground}>
                          <LinearGradient
                            colors={item.faculty.color}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            style={[
                              styles.scoreBarFill,
                              { width: `${item.percentage}%` },
                            ]}
                          />
                        </View>
                        <Text style={styles.scoreText}>{item.score}/5</Text>
                      </View>
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            <View style={styles.resultButtons}>
              <TouchableOpacity style={styles.resetButton} onPress={resetQuiz}>
                <Ionicons name="refresh" size={20} color="#0A1E3C" />
                <Text style={styles.resetButtonText}>Take Quiz Again</Text>
              </TouchableOpacity>
            </View>
          </Animated.View>
        </ScrollView>

        {/* Menu */}
        <Menu visible={menuVisible} onClose={() => setMenuVisible(false)} />
      </SafeAreaView>
    );
  }

  const currentQ = questions[currentQuestion];

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#0A1E3C" />

      <LinearGradient
        colors={["#0A1E3C", "#1A2F4F"] as [string, string]}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <MenuButton onPress={() => setMenuVisible(true)} />
          <View style={styles.headerTextContainer}>
            <Text style={styles.headerTitle}>Career Discovery Quiz</Text>
            <Text style={styles.headerSubtitle}>Find your perfect faculty</Text>
          </View>
        </View>

        <View style={styles.progressContainer}>
          <View style={styles.progressBackground}>
            <Animated.View
              style={[
                styles.progressFill,
                {
                  width: progressAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: ["0%", "100%"],
                  }),
                },
              ]}
            >
              <LinearGradient
                colors={currentQ.color}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={StyleSheet.absoluteFill}
              />
            </Animated.View>
          </View>
          <Text style={styles.progressText}>
            Question {currentQuestion + 1}/{questions.length}
          </Text>
        </View>
      </LinearGradient>

      <ScrollView
        ref={scrollViewRef}
        style={styles.scrollView}
        contentContainerStyle={styles.scrollViewContent}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View
          style={[
            styles.questionContainer,
            {
              transform: [{ translateX: slideAnim }, { scale: scaleAnim }],
              opacity: fadeAnim,
            },
          ]}
        >
          <LinearGradient colors={currentQ.color} style={styles.iconGradient}>
            <Ionicons name={currentQ.icon} size={48} color="#fff" />
          </LinearGradient>

          <View style={styles.questionWrapper}>
            <Text style={styles.questionText}>{currentQ.question}</Text>
          </View>

          <View style={styles.optionsContainer}>
            {currentQ.options.map((option, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.optionButton,
                  selectedOption === index && styles.optionButtonSelected,
                ]}
                onPress={() => handleOptionSelect(index)}
                activeOpacity={0.7}
              >
                <LinearGradient
                  colors={
                    selectedOption === index
                      ? currentQ.color
                      : (["#fff", "#fff"] as [string, string])
                  }
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.optionGradient}
                >
                  <Text
                    style={[
                      styles.optionText,
                      selectedOption === index && styles.optionTextSelected,
                    ]}
                  >
                    {option}
                  </Text>
                </LinearGradient>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.hintContainer}>
            <Ionicons name="heart" size={16} color="#FF6B6B" />
            <Text style={styles.hintText}>Choose what feels right for you</Text>
          </View>
        </Animated.View>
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
    paddingTop: 20,
    paddingBottom: 30,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    zIndex: 10,
  },
  headerContent: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  headerTextContainer: {
    flex: 1,
    marginLeft: 16,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
  },
  headerSubtitle: {
    fontSize: 12,
    color: "rgba(255,255,255,0.8)",
    marginTop: 2,
  },
  progressContainer: {
    marginTop: 10,
  },
  progressBackground: {
    height: 6,
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: 3,
    overflow: "hidden",
    marginBottom: 8,
  },
  progressFill: {
    height: "100%",
    borderRadius: 3,
    overflow: "hidden",
  },
  progressText: {
    fontSize: 12,
    color: "#fff",
    textAlign: "right",
  },
  scrollView: {
    flex: 1,
  },
  scrollViewContent: {
    flexGrow: 1,
    paddingBottom: 20,
  },
  questionContainer: {
    flex: 1,
    padding: 20,
    alignItems: "center",
  },
  iconGradient: {
    width: 90,
    height: 90,
    borderRadius: 45,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 20,
    marginBottom: 30,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  questionWrapper: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    marginBottom: 30,
    width: "100%",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  questionText: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#0A1E3C",
    textAlign: "center",
    lineHeight: 30,
  },
  optionsContainer: {
    width: "100%",
    gap: 12,
    marginBottom: 20,
  },
  optionButton: {
    width: "100%",
    borderRadius: 16,
    overflow: "hidden",
    borderWidth: 2,
    borderColor: "transparent",
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  optionButtonSelected: {
    borderColor: "#0A1E3C",
    elevation: 5,
  },
  optionGradient: {
    padding: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  optionText: {
    fontSize: 16,
    color: "#333",
    textAlign: "center",
    fontWeight: "500",
  },
  optionTextSelected: {
    color: "#fff",
    fontWeight: "bold",
  },
  hintContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 20,
    gap: 8,
    paddingVertical: 10,
  },
  hintText: {
    fontSize: 14,
    color: "#999",
  },
  resultHeader: {
    paddingTop: 20,
    paddingBottom: 20,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    flexDirection: "row",
    alignItems: "center",
  },
  resultHeaderTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
    marginLeft: 16,
  },
  resultScrollView: {
    flex: 1,
  },
  resultScrollContent: {
    padding: 16,
    paddingBottom: 30,
  },
  resultCard: {
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 30,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 10,
  },
  congratsText: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    marginBottom: 20,
  },
  topMatchTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#0A1E3C",
    marginBottom: 16,
  },
  topMatchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F8F9FA",
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  topMatchIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  topMatchTextContainer: {
    flex: 1,
  },
  topMatchName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#0A1E3C",
    marginBottom: 4,
  },
  topMatchDescription: {
    fontSize: 13,
    color: "#666",
    lineHeight: 18,
    marginBottom: 8,
  },
  courseCountBadge: {
    backgroundColor: "#0A1E3C",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: "flex-start",
  },
  courseCountText: {
    color: "#fff",
    fontSize: 11,
    fontWeight: "600",
  },
  toggleButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 14,
    backgroundColor: "#F0F0F0",
    borderRadius: 12,
    marginBottom: 16,
    gap: 8,
  },
  toggleButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#0A1E3C",
  },
  allFacultiesContainer: {
    gap: 12,
    marginBottom: 20,
  },
  facultyScoreCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F8F9FA",
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  facultyScoreIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  facultyScoreInfo: {
    flex: 1,
  },
  facultyScoreName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
    marginBottom: 6,
  },
  scoreBarContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  scoreBarBackground: {
    flex: 1,
    height: 8,
    backgroundColor: "#E0E0E0",
    borderRadius: 4,
    overflow: "hidden",
  },
  scoreBarFill: {
    height: "100%",
    borderRadius: 4,
  },
  scoreText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#666",
    width: 35,
  },
  resultButtons: {
    width: "100%",
    marginTop: 8,
  },
  resetButton: {
    flexDirection: "row",
    padding: 16,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: "#fff",
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#0A1E3C",
  },
  resetButtonText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#0A1E3C",
  },
});
