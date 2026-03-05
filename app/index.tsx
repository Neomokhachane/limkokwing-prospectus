import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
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
import Menu from "./components/Menu";
import MenuButton from "./components/MenuButton";

const { width, height } = Dimensions.get("window");

interface StatItem {
  number: string;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  description: string;
  details: string[];
  funFact: string;
}

interface FeatureItem {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  description: string;
  color: [string, string];
  longDescription: string;
  benefits: string[];
  stats: string;
}

interface StatModalProps {
  visible: boolean;
  stat: StatItem | null;
  onClose: () => void;
}

interface FeatureModalProps {
  visible: boolean;
  feature: FeatureItem | null;
  onClose: () => void;
}

const StatDetailModal = ({ visible, stat, onClose }: StatModalProps) => {
  if (!stat) return null;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <Animated.View style={styles.modalContent}>
          <LinearGradient
            colors={["#0A1E3C", "#1A2F4F"]}
            style={styles.modalGradient}
          >
            <TouchableOpacity style={styles.modalCloseButton} onPress={onClose}>
              <Ionicons name="close" size={24} color="#FFD700" />
            </TouchableOpacity>

            <View style={styles.modalIconContainer}>
              <LinearGradient
                colors={["#FFD700", "#FFA500"]}
                style={styles.modalIcon}
              >
                <Ionicons name={stat.icon} size={40} color="#0A1E3C" />
              </LinearGradient>
            </View>

            <Text style={styles.modalTitle}>{stat.label}</Text>
            <Text style={styles.modalNumber}>{stat.number}</Text>
            <Text style={styles.modalDescription}>{stat.description}</Text>

            <View style={styles.modalDetailsContainer}>
              {stat.details.map((detail, index) => (
                <View key={index} style={styles.modalDetailItem}>
                  <Ionicons name="checkmark-circle" size={20} color="#FFD700" />
                  <Text style={styles.modalDetailText}>{detail}</Text>
                </View>
              ))}
            </View>

            <View style={styles.modalFunFactContainer}>
              <Ionicons name="bulb" size={24} color="#FFD700" />
              <Text style={styles.modalFunFactText}>{stat.funFact}</Text>
            </View>

            <TouchableOpacity
              style={styles.modalExploreButton}
              onPress={onClose}
            >
              <Text style={styles.modalExploreButtonText}>Got it!</Text>
            </TouchableOpacity>
          </LinearGradient>
        </Animated.View>
      </View>
    </Modal>
  );
};

const FeatureDetailModal = ({
  visible,
  feature,
  onClose,
}: FeatureModalProps) => {
  if (!feature) return null;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <Animated.View style={styles.modalContent}>
          <LinearGradient
            colors={["#0A1E3C", "#1A2F4F"]}
            style={styles.modalGradient}
          >
            <TouchableOpacity style={styles.modalCloseButton} onPress={onClose}>
              <Ionicons name="close" size={24} color="#FFD700" />
            </TouchableOpacity>

            <View style={styles.modalIconContainer}>
              <LinearGradient colors={feature.color} style={styles.modalIcon}>
                <Ionicons name={feature.icon} size={40} color="#fff" />
              </LinearGradient>
            </View>

            <Text style={styles.modalTitle}>{feature.title}</Text>
            <Text style={styles.modalFeatureStat}>{feature.stats}</Text>
            <Text style={styles.modalDescription}>
              {feature.longDescription}
            </Text>

            <View style={styles.modalDetailsContainer}>
              {feature.benefits.map((benefit, index) => (
                <View key={index} style={styles.modalDetailItem}>
                  <Ionicons name="star" size={20} color="#FFD700" />
                  <Text style={styles.modalDetailText}>{benefit}</Text>
                </View>
              ))}
            </View>

            <TouchableOpacity
              style={[
                styles.modalExploreButton,
                { backgroundColor: feature.color[0] },
              ]}
              onPress={onClose}
            >
              <Text style={styles.modalExploreButtonText}>Discover More</Text>
            </TouchableOpacity>
          </LinearGradient>
        </Animated.View>
      </View>
    </Modal>
  );
};

export default function HomeScreen() {
  const router = useRouter();
  const [showFullQuote, setShowFullQuote] = useState(false);
  const [selectedStat, setSelectedStat] = useState<StatItem | null>(null);
  const [selectedFeature, setSelectedFeature] = useState<FeatureItem | null>(
    null,
  );
  const [statModalVisible, setStatModalVisible] = useState(false);
  const [featureModalVisible, setFeatureModalVisible] = useState(false);
  const [menuVisible, setMenuVisible] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.95)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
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
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, scaleAnim, slideAnim]);

  const stats: StatItem[] = [
    {
      number: "150+",
      label: "Countries",
      icon: "globe",
      description:
        "Limkokwing University has a truly global presence with students from over 150 countries worldwide.",
      details: [
        "Students from 5 continents",
        "Cultural exchange programs",
        "International partnerships",
        "Global alumni network",
      ],
      funFact:
        "Our students represent more than 150 different nationalities, making us one of the most diverse universities in Africa!",
    },
    {
      number: "30k+",
      label: "Students",
      icon: "people",
      description:
        "Join a vibrant community of over 30,000 creative minds from around the world.",
      details: [
        "Diverse student body",
        "Collaborative learning environment",
        "Peer-to-peer networking",
        "Student clubs and organizations",
      ],
      funFact:
        "That's enough students to fill 3 major stadiums! Every day, thousands of future leaders are learning on our campuses.",
    },
    {
      number: "3",
      label: "Continents",
      icon: "map",
      description:
        "With campuses across Africa, Asia, and Europe, we offer a truly international education.",
      details: [
        "Africa: Lesotho, Botswana, Eswatini",
        "Asia: Malaysia, Indonesia",
        "Europe: United Kingdom",
        "Exchange programs available",
      ],
      funFact:
        "You can start your degree in Lesotho and complete it in Malaysia or the UK through our transfer programs!",
    },
    {
      number: "26",
      label: "Programs",
      icon: "school",
      description:
        "Choose from 26 innovative programs designed to prepare you for the careers of the future.",
      details: [
        "Diplomas and Degrees",
        "Industry-aligned curriculum",
        "Hands-on learning",
        "Expert faculty",
      ],
      funFact:
        "Our programs are updated every year to keep up with the latest industry trends and technologies!",
    },
  ];

  const features: FeatureItem[] = [
    {
      icon: "color-palette",
      title: "Creative Innovation",
      description: "Where creativity meets technology",
      color: ["#FF416C", "#FF4B2B"] as [string, string],
      longDescription:
        "At Limkokwing, creativity isn't just encouraged—it's engineered. Our innovative approach combines artistic expression with cutting-edge technology to produce graduates who think differently and create boldly.",
      benefits: [
        "State-of-the-art design studios",
        "Industry-standard software training",
        "Cross-disciplinary projects",
        "Innovation labs and workshops",
        "Expert mentorship from industry leaders",
      ],
      stats: "95% of graduates employed in creative industries",
    },
    {
      icon: "globe",
      title: "Global Network",
      description: "Connect with 150+ countries",
      color: ["#00B4DB", "#0083B0"] as [string, string],
      longDescription:
        "Join a worldwide community of innovators, creators, and leaders. Our global network opens doors to international opportunities and cross-cultural collaborations that last a lifetime.",
      benefits: [
        "International exchange programs",
        "Global internship opportunities",
        "Multicultural campus environment",
        "Alumni network across 150+ countries",
        "International guest lectures",
      ],
      stats: "30,000+ alumni across 5 continents",
    },
    {
      icon: "trophy",
      title: "Award-Winning",
      description: "Lesotho's most awarded university",
      color: ["#F7971E", "#FFD200"] as [string, string],
      longDescription:
        "Excellence is our standard. Limkokwing University has been recognized repeatedly for our innovative approach to education, our creative graduates, and our contribution to developing global talent.",
      benefits: [
        "Multiple international education awards",
        "Recognized for creative excellence",
        "Award-winning student projects",
        "Industry-acclaimed faculty",
        "Partnerships with global brands",
      ],
      stats: "50+ awards in the last 5 years",
    },
    {
      icon: "rocket",
      title: "Career Ready",
      description: "Fast-track your future",
      color: ["#6C5B7B", "#C06C84"] as [string, string],
      longDescription:
        "We don't just prepare you for a job—we prepare you for a career. Our industry-aligned curriculum, practical training, and career support ensure you graduate ready to make an immediate impact.",
      benefits: [
        "Industry internships",
        "Portfolio development",
        "Career counseling and support",
        "Job placement assistance",
        "Entrepreneurship incubation",
      ],
      stats: "85% of graduates employed within 6 months",
    },
  ];

  const motivationalQuote = "Be The Best. Be A Limkokwing Graduate.";
  const fullQuote =
    "Be The Best in your sphere of studies, trained to succeed, and nurtured to build your future.";

  const handleStatPress = (stat: StatItem) => {
    setSelectedStat(stat);
    setStatModalVisible(true);
  };

  const handleFeaturePress = (feature: FeatureItem) => {
    setSelectedFeature(feature);
    setFeatureModalVisible(true);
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
        <View style={styles.particleContainer}>
          {[...Array(20)].map((_, i) => (
            <Animated.View
              key={i}
              style={[
                styles.particle,
                {
                  left: Math.random() * width,
                  top: Math.random() * height,
                  opacity: fadeAnim,
                  transform: [
                    {
                      scale: fadeAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: [0, Math.random() * 0.5 + 0.5],
                      }),
                    },
                  ],
                },
              ]}
            />
          ))}
        </View>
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
          <Text style={styles.headerTitle}>Limkokwing University</Text>
          <Text style={styles.headerSubtitle}>Lesotho Campus</Text>
        </View>

        <View style={styles.placeholder} />
      </Animated.View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Hero Section */}
        <Animated.View
          style={[
            styles.heroSection,
            {
              opacity: fadeAnim,
              transform: [{ scale: scaleAnim }],
            },
          ]}
        >
          <LinearGradient
            colors={
              ["rgba(255,255,255,0.1)", "transparent"] as [string, string]
            }
            style={styles.heroGradient}
          />

          <View style={styles.heroContent}>
            <View style={styles.logoContainer}>
              <Image
                source={require("../assets/images/limkokwing logo.jpg")}
                style={styles.logoImage}
                resizeMode="cover"
              />
            </View>

            <Text style={styles.universityName}>Limkokwing University</Text>
            <Text style={styles.campusName}>Lesotho Campus</Text>

            <TouchableOpacity
              style={styles.quoteContainer}
              onPress={() => setShowFullQuote(!showFullQuote)}
              activeOpacity={0.7}
            >
              <Text style={styles.quoteText}>
                &quot;{showFullQuote ? fullQuote : motivationalQuote}&quot;
              </Text>
              <Ionicons
                name={showFullQuote ? "chevron-up" : "chevron-down"}
                size={20}
                color="#FFD700"
              />
            </TouchableOpacity>

            <View style={styles.ratingBadge}>
              <Ionicons name="star" size={16} color="#FFD700" />
              <Text style={styles.ratingText}>Top Rated University 2025</Text>
            </View>
          </View>
        </Animated.View>

        {/* Stats Section */}
        <Animated.View
          style={[
            styles.statsSection,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <Text style={styles.sectionTitle}>Global Impact</Text>
          <Text style={styles.sectionSubtitle}>Tap any stat to learn more</Text>
          <View style={styles.statsGrid}>
            {stats.map((stat, index) => (
              <TouchableOpacity
                key={index}
                activeOpacity={0.7}
                onPress={() => handleStatPress(stat)}
              >
                <Animated.View
                  style={[
                    styles.statCard,
                    {
                      transform: [
                        {
                          scale: fadeAnim.interpolate({
                            inputRange: [0, 1],
                            outputRange: [0.8, 1],
                          }),
                        },
                      ],
                    },
                  ]}
                >
                  <LinearGradient
                    colors={
                      ["rgba(255,255,255,0.1)", "rgba(255,255,255,0.05)"] as [
                        string,
                        string,
                      ]
                    }
                    style={styles.statGradient}
                  >
                    <Ionicons name={stat.icon} size={24} color="#FFD700" />
                    <Text style={styles.statNumber}>{stat.number}</Text>
                    <Text style={styles.statLabel}>{stat.label}</Text>
                    <View style={styles.statTapIndicator}>
                      <Ionicons
                        name="information-circle"
                        size={16}
                        color="#FFD700"
                      />
                      <Text style={styles.statTapText}>Tap for info</Text>
                    </View>
                  </LinearGradient>
                </Animated.View>
              </TouchableOpacity>
            ))}
          </View>
        </Animated.View>

        {/* Features Section */}
        <Animated.View
          style={[
            styles.featuresSection,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <Text style={styles.sectionTitle}>Why Choose Us</Text>
          <Text style={styles.sectionSubtitle}>
            Tap any feature to learn more
          </Text>
          <View style={styles.featuresGrid}>
            {features.map((feature, index) => (
              <TouchableOpacity
                key={index}
                activeOpacity={0.7}
                onPress={() => handleFeaturePress(feature)}
              >
                <Animated.View
                  style={[
                    styles.featureCard,
                    {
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
                  <LinearGradient
                    colors={feature.color}
                    style={styles.featureIcon}
                  >
                    <Ionicons name={feature.icon} size={28} color="#fff" />
                  </LinearGradient>
                  <Text style={styles.featureTitle}>{feature.title}</Text>
                  <Text style={styles.featureDescription}>
                    {feature.description}
                  </Text>
                  <View style={styles.featureTapIndicator}>
                    <Ionicons
                      name="information-circle"
                      size={14}
                      color="#FFD700"
                    />
                    <Text style={styles.featureTapText}>Tap for details</Text>
                  </View>
                </Animated.View>
              </TouchableOpacity>
            ))}
          </View>
        </Animated.View>

        {/* CTA Section */}
        <Animated.View
          style={[
            styles.ctaSection,
            {
              opacity: fadeAnim,
              transform: [{ scale: scaleAnim }],
            },
          ]}
        >
          <LinearGradient
            colors={
              ["rgba(255,215,0,0.2)", "rgba(255,215,0,0.1)"] as [string, string]
            }
            style={styles.ctaGradient}
          >
            <Text style={styles.ctaTitle}>Ready to Start Your Journey?</Text>
            <Text style={styles.ctaSubtitle}>
              Join 30,000+ creative minds from 150+ countries
            </Text>

            <View style={styles.ctaButtons}>
              <TouchableOpacity
                style={styles.primaryButton}
                onPress={() => router.push("/faculties")}
                activeOpacity={0.8}
              >
                <LinearGradient
                  colors={["#FFD700", "#FFA500"] as [string, string]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.primaryButtonGradient}
                >
                  <Text style={styles.primaryButtonText}>
                    Explore Faculties
                  </Text>
                  <Ionicons name="arrow-forward" size={20} color="#0A1E3C" />
                </LinearGradient>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.secondaryButton}
                onPress={() => router.push("/quiz")}
                activeOpacity={0.8}
              >
                <Text style={styles.secondaryButtonText}>Take Career Quiz</Text>
                <Ionicons name="help-circle" size={20} color="#FFD700" />
              </TouchableOpacity>
            </View>

            <View style={styles.contactInfo}>
              <View style={styles.contactItem}>
                <Ionicons name="call" size={16} color="#FFD700" />
                <Text style={styles.contactText}>+266 2231 5767</Text>
              </View>
              <View style={styles.contactItem}>
                <Ionicons name="globe" size={16} color="#FFD700" />
                <Text style={styles.contactText}>www.limkokwing.ac.ls</Text>
              </View>
            </View>
          </LinearGradient>
        </Animated.View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>© 2025 Limkokwing University</Text>
          <Text style={styles.footerSubtext}>All rights reserved</Text>
        </View>
      </ScrollView>

      {/* Modals */}
      <StatDetailModal
        visible={statModalVisible}
        stat={selectedStat}
        onClose={() => setStatModalVisible(false)}
      />

      <FeatureDetailModal
        visible={featureModalVisible}
        feature={selectedFeature}
        onClose={() => setFeatureModalVisible(false)}
      />

      {/* Menu */}
      <Menu visible={menuVisible} onClose={() => setMenuVisible(false)} />

      {/* Decorative Elements */}
      <View style={styles.decorativeCircle1} />
      <View style={styles.decorativeCircle2} />
      <View style={styles.decorativeLine1} />
      <View style={styles.decorativeLine2} />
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
  particleContainer: {
    position: "absolute",
    width: "100%",
    height: "100%",
  },
  particle: {
    position: "absolute",
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#FFD700",
    opacity: 0.3,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 50,
    paddingBottom: 10,
    zIndex: 10,
  },
  headerTextContainer: {
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#fff",
  },
  headerSubtitle: {
    fontSize: 11,
    color: "rgba(255,255,255,0.6)",
    marginTop: 2,
  },
  placeholder: {
    width: 45,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 30,
  },
  heroSection: {
    minHeight: height * 0.5,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 20,
    position: "relative",
  },
  heroGradient: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 200,
  },
  heroContent: {
    alignItems: "center",
    zIndex: 2,
  },
  logoContainer: {
    marginBottom: 20,
    shadowColor: "#FFD700",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  logoImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: "#FFD700",
  },
  universityName: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
    marginBottom: 8,
    textShadowColor: "rgba(255,215,0,0.3)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 10,
  },
  campusName: {
    fontSize: 18,
    color: "#FFD700",
    marginBottom: 20,
    letterSpacing: 2,
  },
  quoteContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.1)",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 30,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "rgba(255,215,0,0.3)",
  },
  quoteText: {
    fontSize: 14,
    color: "#fff",
    fontStyle: "italic",
    marginRight: 8,
    maxWidth: width * 0.7,
  },
  ratingBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,215,0,0.1)",
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 25,
    gap: 6,
  },
  ratingText: {
    fontSize: 12,
    color: "#FFD700",
    fontWeight: "600",
  },
  statsSection: {
    paddingHorizontal: 20,
    marginTop: 40,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 8,
    letterSpacing: 1,
  },
  sectionSubtitle: {
    fontSize: 12,
    color: "rgba(255,215,0,0.7)",
    marginBottom: 20,
    fontStyle: "italic",
  },
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 12,
  },
  statCard: {
    width: (width - 52) / 2,
    backgroundColor: "rgba(255,255,255,0.05)",
    borderRadius: 20,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(255,215,0,0.2)",
  },
  statGradient: {
    padding: 20,
    alignItems: "center",
  },
  statNumber: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#FFD700",
    marginTop: 10,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: "rgba(255,255,255,0.7)",
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 8,
  },
  statTapIndicator: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 4,
  },
  statTapText: {
    fontSize: 10,
    color: "#FFD700",
  },
  featuresSection: {
    paddingHorizontal: 20,
    marginTop: 40,
  },
  featuresGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 12,
  },
  featureCard: {
    width: (width - 52) / 2,
    backgroundColor: "rgba(255,255,255,0.05)",
    borderRadius: 20,
    padding: 20,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,215,0,0.2)",
  },
  featureIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  featureTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 4,
    textAlign: "center",
  },
  featureDescription: {
    fontSize: 11,
    color: "rgba(255,255,255,0.6)",
    textAlign: "center",
    lineHeight: 14,
    marginBottom: 8,
  },
  featureTapIndicator: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 4,
  },
  featureTapText: {
    fontSize: 9,
    color: "#FFD700",
  },
  ctaSection: {
    paddingHorizontal: 20,
    marginTop: 40,
  },
  ctaGradient: {
    borderRadius: 30,
    padding: 30,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,215,0,0.3)",
  },
  ctaTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
    marginBottom: 10,
  },
  ctaSubtitle: {
    fontSize: 14,
    color: "rgba(255,255,255,0.7)",
    textAlign: "center",
    marginBottom: 25,
    lineHeight: 20,
  },
  ctaButtons: {
    width: "100%",
    gap: 12,
    marginBottom: 25,
  },
  primaryButton: {
    width: "100%",
    borderRadius: 15,
    overflow: "hidden",
  },
  primaryButtonGradient: {
    flexDirection: "row",
    padding: 16,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#0A1E3C",
  },
  secondaryButton: {
    flexDirection: "row",
    padding: 16,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: "rgba(255,255,255,0.05)",
    borderRadius: 15,
    borderWidth: 2,
    borderColor: "#FFD700",
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FFD700",
  },
  contactInfo: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 20,
  },
  contactItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  contactText: {
    fontSize: 12,
    color: "rgba(255,255,255,0.7)",
  },
  footer: {
    alignItems: "center",
    marginTop: 40,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: "rgba(255,215,0,0.2)",
  },
  footerText: {
    fontSize: 12,
    color: "rgba(255,255,255,0.5)",
    marginBottom: 4,
  },
  footerSubtext: {
    fontSize: 10,
    color: "rgba(255,255,255,0.3)",
  },
  decorativeCircle1: {
    position: "absolute",
    top: 100,
    right: -50,
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: "rgba(255,215,0,0.1)",
  },
  decorativeCircle2: {
    position: "absolute",
    bottom: 200,
    left: -50,
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: "rgba(255,215,0,0.05)",
  },
  decorativeLine1: {
    position: "absolute",
    top: 300,
    left: 50,
    width: 100,
    height: 2,
    backgroundColor: "rgba(255,215,0,0.2)",
    transform: [{ rotate: "45deg" }],
  },
  decorativeLine2: {
    position: "absolute",
    bottom: 400,
    right: 50,
    width: 100,
    height: 2,
    backgroundColor: "rgba(255,215,0,0.2)",
    transform: [{ rotate: "-45deg" }],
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
    alignItems: "center",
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
  modalIconContainer: {
    marginBottom: 20,
    marginTop: 10,
  },
  modalIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 3,
    borderColor: "#fff",
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FFD700",
    marginBottom: 8,
    textAlign: "center",
  },
  modalNumber: {
    fontSize: 48,
    fontWeight: "bold",
    color: "#FFD700",
    marginBottom: 16,
  },
  modalFeatureStat: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FFD700",
    marginBottom: 16,
    textAlign: "center",
  },
  modalDescription: {
    fontSize: 14,
    color: "rgba(255,255,255,0.8)",
    textAlign: "center",
    marginBottom: 20,
    lineHeight: 20,
  },
  modalDetailsContainer: {
    width: "100%",
    marginBottom: 20,
  },
  modalDetailItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
    gap: 10,
  },
  modalDetailText: {
    fontSize: 13,
    color: "#fff",
    flex: 1,
  },
  modalFunFactContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,215,0,0.1)",
    padding: 15,
    borderRadius: 15,
    marginBottom: 20,
    gap: 10,
  },
  modalFunFactText: {
    fontSize: 12,
    color: "#FFD700",
    flex: 1,
    fontStyle: "italic",
  },
  modalExploreButton: {
    width: "100%",
    padding: 16,
    backgroundColor: "#FFD700",
    borderRadius: 15,
    alignItems: "center",
  },
  modalExploreButtonText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#0A1E3C",
  },
});
