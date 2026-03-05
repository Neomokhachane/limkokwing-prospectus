import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  FlatList,
  Image,
  Modal,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import YouTubeIframe from "react-native-youtube-iframe";
import Menu from "./components/Menu";
import MenuButton from "./components/MenuButton";

const { width, height } = Dimensions.get("window");

interface Course {
  name: string;
  description: string;
  image: string;
  videoId: string;
  videoTitle: string;
  duration: string;
  level: string;
}

interface FacultyInfo {
  name: string;
  overview: string;
  careerOpps: string[];
  skills: string[];
  courses: Course[];
}

export default function CoursesScreen() {
  const router = useRouter();
  const { faculty } = useLocalSearchParams<{ faculty: string }>();
  const [ratings, setRatings] = useState<number[]>([]);
  const [selectedVideo, setSelectedVideo] = useState<{
    courseIndex: number;
    videoId: string;
    title: string;
    duration: string;
  } | null>(null);
  const [videoModalVisible, setVideoModalVisible] = useState(false);
  const [facultyInfoModalVisible, setFacultyInfoModalVisible] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [menuVisible, setMenuVisible] = useState(false);
  const isInitialized = useRef(false);

  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.95)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 8,
        tension: 40,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, scaleAnim, slideAnim]);

  // REAL COURSES FROM LIMKOKWING PROSPECTUS WITH YOUR YOUTUBE VIDEOS
  const getFacultyInfo = (): FacultyInfo => {
    switch (faculty) {
      case "Faculty of Design Innovation":
        return {
          name: "Faculty of Design Innovation",
          overview:
            "The Faculty of Design Innovation at Limkokwing University prepares students for creative careers in advertising, graphic design, and fashion. Our programs combine artistic vision with practical skills to create industry-ready graduates.",
          careerOpps: [
            "Creative Director",
            "Graphic Designer",
            "Fashion Designer",
            "Advertising Art Director",
            "UX/UI Designer",
            "Brand Identity Designer",
          ],
          skills: [
            "Visual Communication",
            "Typography",
            "Color Theory",
            "Digital Design Tools",
            "Fashion Illustration",
            "Pattern Making",
          ],
          courses: [
            {
              name: "Diploma in Creative Advertising",
              description:
                "Learn to create compelling advertising campaigns that capture audience attention and drive brand engagement.",
              image:
                "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=400",
              videoId: "vVKgbr21qRs",
              videoTitle: "Creative Advertising Explained",
              duration: "3:45",
              level: "Diploma",
            },
            {
              name: "Diploma in Graphic Design",
              description:
                "Master visual communication, typography, and digital design tools to create stunning visual content.",
              image:
                "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=400",
              videoId: "wwo6Gdx3x7s",
              videoTitle: "What is Graphic Design?",
              duration: "4:20",
              level: "Diploma",
            },
            {
              name: "Diploma in Fashion and Apparel Design",
              description:
                "Develop skills in fashion illustration, pattern making, and garment construction for the fashion industry.",
              image:
                "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=400",
              videoId: "_ADkxx3qFis",
              videoTitle: "Fashion Design Process",
              duration: "5:00",
              level: "Diploma",
            },
          ],
        };

      case "Faculty of Communication, Media and Broadcasting":
        return {
          name: "Faculty of Communication, Media and Broadcasting",
          overview:
            "The Faculty of Communication, Media and Broadcasting trains the next generation of storytellers, journalists, and media professionals. Students learn in professional-grade studios and gain hands-on experience in all aspects of media production.",
          careerOpps: [
            "Journalist",
            "News Anchor",
            "Film Director",
            "Producer",
            "Public Relations Specialist",
            "Content Creator",
          ],
          skills: [
            "News Writing",
            "Video Production",
            "Audio Engineering",
            "Scriptwriting",
            "Media Ethics",
            "Digital Journalism",
          ],
          courses: [
            {
              name: "Degree in Professional Communication",
              description:
                "Advanced study of strategic communication, corporate messaging, and media relations.",
              image:
                "https://images.unsplash.com/photo-1589903308904-1010c2294adc?w=400",
              videoId: "kVlTQZqWIq4",
              videoTitle: "Professional Communication Strategies",
              duration: "4:15",
              level: "Degree",
            },
            {
              name: "Degree in Broadcasting & Journalism",
              description:
                "Comprehensive training in news reporting, broadcasting techniques, and digital journalism.",
              image:
                "https://images.unsplash.com/photo-1495020689064-9584e8835b81?w=400",
              videoId: "a7Y07B0xqbg",
              videoTitle: "Broadcast Journalism",
              duration: "5:30",
              level: "Degree",
            },
            {
              name: "Diploma in Television and Film production",
              description:
                "Hands-on experience in video production, directing, editing, and scriptwriting.",
              image:
                "https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?w=400",
              videoId: "2ns4Avc1b_E",
              videoTitle: "Film Production Basics",
              duration: "4:45",
              level: "Diploma",
            },
            {
              name: "Diploma in Broadcasting (Radio and TV)",
              description:
                "Learn the art of audio and video broadcasting, presentation skills, and production techniques.",
              image:
                "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=400",
              videoId: "c1kHIfj3jyc",
              videoTitle: "Radio Broadcasting",
              duration: "5:15",
              level: "Diploma",
            },
            {
              name: "Diploma in Public Relations",
              description:
                "Develop skills in reputation management, crisis communication, and media relations.",
              image:
                "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400",
              videoId: "VejDCJ9_wuk",
              videoTitle: "Public Relations Strategy",
              duration: "4:30",
              level: "Diploma",
            },
            {
              name: "Diploma in Journalism and Media",
              description:
                "Master the fundamentals of news writing, investigative journalism, and digital media production.",
              image:
                "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=400",
              videoId: "g81IJBStZr4",
              videoTitle: "Modern Journalism",
              duration: "4:45",
              level: "Diploma",
            },
          ],
        };

      case "Faculty of Architecture and the Built Environment":
        return {
          name: "Faculty of Architecture and the Built Environment",
          overview:
            "The Faculty of Architecture and the Built Environment shapes future architects who will design sustainable, innovative, and beautiful structures. Students learn to balance aesthetics with functionality and environmental responsibility.",
          careerOpps: [
            "Architect",
            "Urban Planner",
            "Interior Designer",
            "Landscape Architect",
            "Construction Manager",
            "Sustainable Design Consultant",
          ],
          skills: [
            "Architectural Drawing",
            "3D Modeling",
            "Building Technology",
            "Sustainable Design",
            "Structural Analysis",
            "Project Management",
          ],
          courses: [
            {
              name: "Diploma in Architectural Technology",
              description:
                "Study architectural design, building technology, and construction methods for modern structures.",
              image:
                "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=400",
              videoId: "VWN8SBZk1Hc",
              videoTitle: "Architectural Technology",
              duration: "4:30",
              level: "Diploma",
            },
          ],
        };

      case "Faculty of Business and Globalization":
        return {
          name: "Faculty of Business and Globalization",
          overview:
            "The Faculty of Business and Globalization prepares students for leadership in an interconnected world. Our programs develop strategic thinkers who understand global markets, cross-cultural communication, and innovative business practices.",
          careerOpps: [
            "Business Consultant",
            "Entrepreneur",
            "Marketing Director",
            "HR Manager",
            "International Trade Specialist",
            "Financial Analyst",
          ],
          skills: [
            "Strategic Planning",
            "Global Market Analysis",
            "Cross-Cultural Communication",
            "Financial Management",
            "Leadership",
            "Digital Marketing",
          ],
          courses: [
            {
              name: "Degree in International Business",
              description:
                "Understand global markets, international trade regulations, and cross-cultural business strategies.",
              image:
                "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=400",
              videoId: "gnxSv2jjdlA",
              videoTitle: "International Business",
              duration: "5:20",
              level: "Degree",
            },
            {
              name: "Degree in Entrepreneurship",
              description:
                "Learn to launch and manage successful ventures with innovative business models.",
              image:
                "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=400",
              videoId: "pC5l5j2u9SQ",
              videoTitle: "Entrepreneurship",
              duration: "4:45",
              level: "Degree",
            },
            {
              name: "Degree in Human Resource Management",
              description:
                "Master talent acquisition, employee relations, and organizational development.",
              image:
                "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400",
              videoId: "bI9RZjF-538",
              videoTitle: "HR Management",
              duration: "5:10",
              level: "Degree",
            },
            {
              name: "Diploma in Business Management",
              description:
                "Foundation in business operations, leadership principles, and organizational behavior.",
              image:
                "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400",
              videoId: "HE9JioDuXkQ",
              videoTitle: "Business Management Course 101",
              duration: "8:15",
              level: "Diploma",
            },
            {
              name: "Diploma in Retail Management",
              description:
                "Specialized training in retail operations, merchandising, and customer experience management.",
              image:
                "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400",
              videoId: "5iRDd-f1nmg",
              videoTitle: "Retail Management",
              duration: "4:30",
              level: "Diploma",
            },
            {
              name: "Diploma in Marketing",
              description:
                "Learn market research, consumer behavior, and digital marketing strategies.",
              image:
                "https://images.unsplash.com/photo-1557838923-2985c318be48?w=400",
              videoId: "QusJ4fpWQwA",
              videoTitle: "Marketing",
              duration: "5:00",
              level: "Diploma",
            },
          ],
        };

      case "Faculty of Creativity in Tourism and Hospitality":
        return {
          name: "Faculty of Creativity in Tourism and Hospitality",
          overview:
            "The Faculty of Creativity in Tourism and Hospitality trains professionals who create exceptional experiences for travelers and guests. Students learn the art of hospitality combined with business acumen and cultural awareness.",
          careerOpps: [
            "Hotel Manager",
            "Event Planner",
            "Tourism Director",
            "Travel Consultant",
            "Resort Manager",
            "Restaurant Manager",
          ],
          skills: [
            "Customer Service Excellence",
            "Event Planning",
            "Tourism Marketing",
            "Hotel Operations",
            "Cultural Awareness",
            "Culinary Arts Management",
          ],
          courses: [
            {
              name: "Degree in Tourism Management",
              description:
                "Advanced study of tourism development, destination management, and sustainable tourism practices.",
              image:
                "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400",
              videoId: "Z6duN7DV_FE",
              videoTitle: "Tourism Management",
              duration: "5:15",
              level: "Degree",
            },
            {
              name: "Diploma in Tourism Management",
              description:
                "Foundation in travel operations, tour planning, and tourism marketing.",
              image:
                "https://images.unsplash.com/photo-1533104816931-20fa691ff6ca?w=400",
              videoId: "G-uEMlVQGdU",
              videoTitle: "Travel & Tourism",
              duration: "4:20",
              level: "Diploma",
            },
            {
              name: "Diploma in Hotel Management",
              description:
                "Comprehensive training in hotel operations, front office management, and hospitality services.",
              image:
                "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400",
              videoId: "8IGSb7Z0m8M",
              videoTitle: "Hotel Management",
              duration: "0:45",
              level: "Diploma",
            },
            {
              name: "Diploma in Events Management",
              description:
                "Learn to plan, coordinate, and execute successful events from conception to completion.",
              image:
                "https://images.unsplash.com/photo-1511578314322-379afb476865?w=400",
              videoId: "SUlAqLn1h34",
              videoTitle: "Events Management",
              duration: "4:55",
              level: "Diploma",
            },
          ],
        };

      case "Faculty of Information and Communication Technology":
        return {
          name: "Faculty of Information and Communication Technology",
          overview:
            "The Faculty of Information and Communication Technology prepares students for careers at the forefront of the digital revolution. From software development to cybersecurity, our programs combine theory with hands-on practice.",
          careerOpps: [
            "Software Engineer",
            "IT Consultant",
            "Data Scientist",
            "Cybersecurity Expert",
            "Network Administrator",
            "AI/Machine Learning Specialist",
          ],
          skills: [
            "Programming",
            "Database Management",
            "Network Security",
            "Cloud Computing",
            "Web Development",
            "Systems Analysis",
          ],
          courses: [
            {
              name: "Degree in Software Engineering with Multimedia",
              description:
                "Advanced software development with focus on multimedia applications and interactive systems.",
              image:
                "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=400",
              videoId: "iIxZrYzJJ7I",
              videoTitle: "Software Engineering",
              duration: "5:30",
              level: "Degree",
            },
            {
              name: "Degree in Business Information Technology",
              description:
                "Integration of business processes with information technology solutions.",
              image:
                "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400",
              videoId: "-Zpu85fWglA",
              videoTitle: "Business IT",
              duration: "4:50",
              level: "Degree",
            },
            {
              name: "Degree in Information Technology",
              description:
                "Comprehensive study of computer systems, networks, and IT infrastructure.",
              image:
                "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400",
              videoId: "ZgN6ADhu0LU",
              videoTitle: "Information Technology",
              duration: "5:15",
              level: "Degree",
            },
            {
              name: "Diploma in Multimedia and Software Engineering",
              description:
                "Hands-on training in software development and multimedia content creation.",
              image:
                "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400",
              videoId: "6QI9b-5NXWI",
              videoTitle: "Multimedia Development",
              duration: "4:40",
              level: "Diploma",
            },
            {
              name: "Diploma in Business Information Technology",
              description:
                "Foundation in IT systems and business applications.",
              image:
                "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400",
              videoId: "uWsKxl76qek",
              videoTitle: "Business IT Basics",
              duration: "5:00",
              level: "Diploma",
            },
            {
              name: "Diploma in Information Technology",
              description:
                "Basic to intermediate IT skills, programming, and system administration.",
              image:
                "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=400",
              videoId: "XZrckLYqdys",
              videoTitle: "IT Fundamentals",
              duration: "4:30",
              level: "Diploma",
            },
          ],
        };

      default:
        return {
          name: faculty || "Faculty",
          overview: "Explore our programs and discover your potential.",
          careerOpps: ["Various career paths available"],
          skills: ["Multiple skills to develop"],
          courses: [],
        };
    }
  };

  const facultyInfo = getFacultyInfo();
  const courses = facultyInfo.courses;

  useEffect(() => {
    if (!isInitialized.current) {
      setRatings(new Array(courses.length).fill(0));
      isInitialized.current = true;
    }
  }, [courses]);

  const handleStarPress = (courseIndex: number, starIndex: number) => {
    setRatings((prev) => {
      const newRatings = [...prev];
      const newRating = starIndex + 1;

      if (newRatings[courseIndex] === newRating) {
        newRatings[courseIndex] = 0;
      } else {
        newRatings[courseIndex] = newRating;
      }

      return newRatings;
    });
  };

  const handleVideoPress = (
    courseIndex: number,
    videoId: string,
    title: string,
    duration: string,
  ) => {
    setSelectedVideo({
      courseIndex,
      videoId,
      title,
      duration,
    });
    setPlaying(true);
    setVideoModalVisible(true);
  };

  const handleCloseVideoModal = () => {
    setPlaying(false);
    setVideoModalVisible(false);
  };

  const renderStars = (courseIndex: number) => {
    const currentRating = ratings[courseIndex] || 0;
    const stars = [];

    for (let i = 1; i <= 6; i++) {
      const isActive = i <= currentRating;

      stars.push(
        <TouchableOpacity
          key={i}
          onPress={() => handleStarPress(courseIndex, i - 1)}
          activeOpacity={0.7}
          style={styles.starButton}
        >
          <Ionicons
            name={isActive ? "star" : "star-outline"}
            size={24}
            color={isActive ? "#FFD700" : "#CBD5E0"}
          />
        </TouchableOpacity>,
      );
    }

    return <View style={styles.starsRow}>{stars}</View>;
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="transparent"
        translucent
      />

      {/* Animated Background */}
      <View style={styles.backgroundContainer}>
        <LinearGradient
          colors={["#0A1E3C", "#1A2F4F", "#0A1E3C"] as [string, string, string]}
          style={StyleSheet.absoluteFill}
        />
      </View>

      {/* Header with Menu Button */}
      <Animated.View
        style={[
          styles.header,
          { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
        ]}
      >
        <MenuButton onPress={() => setMenuVisible(true)} />

        <View style={styles.headerTextContainer}>
          <Text style={styles.headerTitle}>{facultyInfo.name}</Text>
          <Text style={styles.headerSubtitle}>{courses.length} Programs</Text>
        </View>

        <TouchableOpacity
          style={styles.infoButton}
          onPress={() => setFacultyInfoModalVisible(true)}
        >
          <Ionicons name="information-circle" size={28} color="#FFD700" />
        </TouchableOpacity>
      </Animated.View>

      {/* Main Content */}
      <Animated.View style={[styles.mainContent, { opacity: fadeAnim }]}>
        <FlatList
          data={courses}
          keyExtractor={(item, index) => index.toString()}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          renderItem={({ item, index }) => (
            <Animated.View
              style={[
                styles.courseCard,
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
              <Image source={{ uri: item.image }} style={styles.courseImage} />
              <LinearGradient
                colors={["transparent", "rgba(0,0,0,0.8)"]}
                style={styles.imageOverlay}
              />

              <View style={styles.courseContent}>
                <View style={styles.courseHeader}>
                  <Text style={styles.courseName}>{item.name}</Text>
                  <View style={styles.levelBadge}>
                    <Text style={styles.levelText}>{item.level}</Text>
                  </View>
                </View>

                <Text style={styles.courseDescription} numberOfLines={2}>
                  {item.description}
                </Text>

                <View style={styles.courseMetaRow}>
                  <View style={styles.durationBadge}>
                    <Ionicons name="time" size={12} color="#FFD700" />
                    <Text style={styles.durationText}>{item.duration}</Text>
                  </View>

                  <View style={styles.ratingContainer}>
                    {renderStars(index)}
                  </View>
                </View>

                <TouchableOpacity
                  style={styles.watchButton}
                  onPress={() =>
                    handleVideoPress(
                      index,
                      item.videoId,
                      item.videoTitle,
                      item.duration,
                    )
                  }
                  activeOpacity={0.8}
                >
                  <LinearGradient
                    colors={["#FFD700", "#FFA500"]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.watchButtonGradient}
                  >
                    <Ionicons name="play" size={18} color="#0A1E3C" />
                    <Text style={styles.watchButtonText}>Watch Preview</Text>
                  </LinearGradient>
                </TouchableOpacity>
              </View>
            </Animated.View>
          )}
        />
      </Animated.View>

      {/* Faculty Info Modal */}
      <Modal
        visible={facultyInfoModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setFacultyInfoModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <Animated.View
            style={[styles.modalContent, { transform: [{ scale: scaleAnim }] }]}
          >
            <LinearGradient
              colors={["#0A1E3C", "#1A2F4F"]}
              style={styles.modalGradient}
            >
              <TouchableOpacity
                style={styles.modalCloseButton}
                onPress={() => setFacultyInfoModalVisible(false)}
              >
                <Ionicons name="close" size={24} color="#FFD700" />
              </TouchableOpacity>

              <Text style={styles.modalTitle}>{facultyInfo.name}</Text>

              <ScrollView
                style={styles.modalScroll}
                showsVerticalScrollIndicator={false}
              >
                <Text style={styles.modalSectionTitle}>Overview</Text>
                <Text style={styles.modalText}>{facultyInfo.overview}</Text>

                <Text style={styles.modalSectionTitle}>
                  Career Opportunities
                </Text>
                {facultyInfo.careerOpps.map((opp, index) => (
                  <View key={index} style={styles.modalListItem}>
                    <Ionicons name="briefcase" size={16} color="#FFD700" />
                    <Text style={styles.modalListItemText}>{opp}</Text>
                  </View>
                ))}

                <Text style={styles.modalSectionTitle}>
                  Key Skills You Will Learn
                </Text>
                {facultyInfo.skills.map((skill, index) => (
                  <View key={index} style={styles.modalListItem}>
                    <Ionicons
                      name="checkmark-circle"
                      size={16}
                      color="#FFD700"
                    />
                    <Text style={styles.modalListItemText}>{skill}</Text>
                  </View>
                ))}
              </ScrollView>

              <TouchableOpacity
                style={styles.modalButton}
                onPress={() => setFacultyInfoModalVisible(false)}
              >
                <Text style={styles.modalButtonText}>Got it!</Text>
              </TouchableOpacity>
            </LinearGradient>
          </Animated.View>
        </View>
      </Modal>

      {/* Video Modal */}
      <Modal
        visible={videoModalVisible}
        transparent
        animationType="fade"
        onRequestClose={handleCloseVideoModal}
      >
        <View style={styles.videoModalOverlay}>
          <Animated.View
            style={[
              styles.videoModalContent,
              { transform: [{ scale: scaleAnim }] },
            ]}
          >
            <LinearGradient
              colors={["#0A1E3C", "#1A2F4F"]}
              style={styles.videoModalGradient}
            >
              <TouchableOpacity
                style={styles.videoModalCloseButton}
                onPress={handleCloseVideoModal}
              >
                <Ionicons name="close" size={24} color="#FFD700" />
              </TouchableOpacity>

              {selectedVideo && (
                <>
                  <View style={styles.videoContainer}>
                    <YouTubeIframe
                      videoId={selectedVideo.videoId}
                      height={200}
                      play={playing}
                      onChangeState={(event: { state: string }) => {
                        if (event.state === "ended") {
                          setPlaying(false);
                        }
                      }}
                      initialPlayerParams={{
                        controls: true,
                        modestbranding: true,
                        rel: false,
                        showClosedCaptions: true,
                      }}
                    />
                  </View>

                  <View style={styles.videoInfoContainer}>
                    <Text style={styles.videoModalTitle}>
                      {selectedVideo.title}
                    </Text>

                    <View style={styles.videoModalMeta}>
                      <Ionicons name="time" size={14} color="#FFD700" />
                      <Text style={styles.videoModalDuration}>
                        {selectedVideo.duration}
                      </Text>
                    </View>

                    <View style={styles.videoRatingSection}>
                      <Text style={styles.videoRatingLabel}>
                        Rate this course:
                      </Text>
                      <View style={styles.videoStarsRow}>
                        {renderStars(selectedVideo.courseIndex)}
                      </View>
                    </View>
                  </View>
                </>
              )}
            </LinearGradient>
          </Animated.View>
        </View>
      </Modal>

      {/* Menu */}
      <Menu visible={menuVisible} onClose={() => setMenuVisible(false)} />

      {/* Decorative Elements */}
      <View style={styles.decorativeCircle1} />
      <View style={styles.decorativeCircle2} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#0A1E3C",
  },
  backgroundContainer: {
    position: "absolute",
    width: "100%",
    height: "100%",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 50,
    paddingBottom: 20,
    zIndex: 10,
  },
  headerTextContainer: {
    flex: 1,
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 11,
    color: "rgba(255,255,255,0.6)",
  },
  infoButton: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: "rgba(255,255,255,0.1)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#FFD700",
  },
  mainContent: {
    flex: 1,
    paddingHorizontal: 16,
  },
  listContent: {
    paddingBottom: 20,
  },
  courseCard: {
    backgroundColor: "#fff",
    borderRadius: 20,
    marginBottom: 16,
    overflow: "hidden",
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  courseImage: {
    width: "100%",
    height: 140,
  },
  imageOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 140,
  },
  courseContent: {
    padding: 16,
  },
  courseHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  courseName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#0A1E3C",
    flex: 1,
    marginRight: 8,
  },
  levelBadge: {
    backgroundColor: "#FFD700",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  levelText: {
    fontSize: 10,
    fontWeight: "bold",
    color: "#0A1E3C",
  },
  courseDescription: {
    fontSize: 13,
    color: "#666",
    lineHeight: 18,
    marginBottom: 12,
  },
  courseMetaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  durationBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(10,30,60,0.1)",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  durationText: {
    fontSize: 11,
    color: "#0A1E3C",
    fontWeight: "500",
  },
  ratingContainer: {
    flexDirection: "row",
  },
  starsRow: {
    flexDirection: "row",
    gap: 2,
  },
  starButton: {
    padding: 2,
  },
  watchButton: {
    width: "100%",
    borderRadius: 12,
    overflow: "hidden",
  },
  watchButtonGradient: {
    flexDirection: "row",
    padding: 12,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  watchButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#0A1E3C",
  },
  decorativeCircle1: {
    position: "absolute",
    top: 150,
    right: -80,
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: "rgba(255,215,0,0.1)",
  },
  decorativeCircle2: {
    position: "absolute",
    bottom: 100,
    left: -80,
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: "rgba(0,180,219,0.1)",
  },
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.8)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  modalContent: {
    width: width * 0.9,
    maxHeight: height * 0.8,
    borderRadius: 30,
    overflow: "hidden",
    backgroundColor: "#0A1E3C",
    borderWidth: 1,
    borderColor: "#FFD700",
  },
  modalGradient: {
    padding: 24,
  },
  modalCloseButton: {
    position: "absolute",
    top: 16,
    right: 16,
    zIndex: 10,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.1)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#FFD700",
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FFD700",
    textAlign: "center",
    marginBottom: 20,
    marginTop: 10,
    paddingHorizontal: 30,
  },
  modalScroll: {
    maxHeight: height * 0.5,
  },
  modalSectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#fff",
    marginTop: 16,
    marginBottom: 8,
  },
  modalText: {
    fontSize: 13,
    color: "rgba(255,255,255,0.8)",
    lineHeight: 18,
    marginBottom: 8,
  },
  modalListItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
    gap: 10,
  },
  modalListItemText: {
    fontSize: 13,
    color: "#fff",
    flex: 1,
  },
  modalButton: {
    marginTop: 20,
    padding: 14,
    backgroundColor: "#FFD700",
    borderRadius: 12,
    alignItems: "center",
  },
  modalButtonText: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#0A1E3C",
  },
  // Video Modal Styles
  videoModalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.9)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  videoModalContent: {
    width: width * 0.95,
    maxHeight: height * 0.8,
    borderRadius: 20,
    overflow: "hidden",
    backgroundColor: "#0A1E3C",
    borderWidth: 1,
    borderColor: "#FFD700",
  },
  videoModalGradient: {
    padding: 16,
  },
  videoModalCloseButton: {
    position: "absolute",
    top: 12,
    right: 12,
    zIndex: 10,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#FFD700",
  },
  videoContainer: {
    width: "100%",
    height: 200,
    backgroundColor: "#000",
    borderRadius: 12,
    overflow: "hidden",
    marginBottom: 16,
  },
  videoInfoContainer: {
    padding: 12,
  },
  videoModalTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#FFD700",
    marginBottom: 8,
  },
  videoModalMeta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 16,
  },
  videoModalDuration: {
    fontSize: 12,
    color: "rgba(255,255,255,0.7)",
  },
  videoRatingSection: {
    borderTopWidth: 1,
    borderTopColor: "rgba(255,215,0,0.2)",
    paddingTop: 16,
  },
  videoRatingLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#fff",
    marginBottom: 8,
  },
  videoStarsRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 4,
  },
});
