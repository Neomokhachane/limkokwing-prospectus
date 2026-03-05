import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useEffect, useRef } from "react";
import {
  Animated,
  Dimensions,
  Modal,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const { width } = Dimensions.get("window");
const MENU_WIDTH = width * 0.75;

interface MenuProps {
  visible: boolean;
  onClose: () => void;
}

export default function Menu({ visible, onClose }: MenuProps) {
  const router = useRouter();
  const slideAnim = useRef(new Animated.Value(-MENU_WIDTH)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 0.5,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: -MENU_WIDTH,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [visible, slideAnim, fadeAnim]);

  const menuItems = [
    {
      icon: "home",
      label: "Home",
      route: "/",
      color: ["#FFD700", "#FFA500"] as [string, string],
    },
    {
      icon: "school",
      label: "Faculties",
      route: "/faculties",
      color: ["#FF416C", "#FF4B2B"] as [string, string],
    },
    {
      icon: "help-circle",
      label: "Career Quiz",
      route: "/quiz",
      color: ["#00B4DB", "#0083B0"] as [string, string],
    },
    {
      icon: "book",
      label: "Courses",
      route: "/courses",
      color: ["#16A085", "#27AE60"] as [string, string],
    },
  ];

  const handleMenuItemPress = (route: string) => {
    onClose();
    setTimeout(() => {
      router.push(route as any);
    }, 300);
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      onRequestClose={onClose}
    >
      <StatusBar barStyle="light-content" />

      <Animated.View style={[styles.overlay, { opacity: fadeAnim }]}>
        <TouchableOpacity style={styles.overlayTouch} onPress={onClose} />
      </Animated.View>

      <Animated.View
        style={[
          styles.menuContainer,
          { transform: [{ translateX: slideAnim }] },
        ]}
      >
        <LinearGradient
          colors={["#0A1E3C", "#1A2F4F"] as [string, string]}
          style={styles.menuGradient}
        >
          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <Ionicons name="close" size={24} color="#FFD700" />
          </TouchableOpacity>

          <View style={styles.menuHeader}>
            <View style={styles.logoContainer}>
              <LinearGradient
                colors={["#FFD700", "#FFA500"] as [string, string]}
                style={styles.logoGradient}
              >
                <Text style={styles.logoText}>LUCT</Text>
              </LinearGradient>
            </View>
            <Text style={styles.welcomeText}>Menu</Text>
          </View>

          <View style={styles.menuItems}>
            {menuItems.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={styles.menuItem}
                onPress={() => handleMenuItemPress(item.route)}
              >
                <LinearGradient colors={item.color} style={styles.menuItemIcon}>
                  <Ionicons name={item.icon as any} size={22} color="#fff" />
                </LinearGradient>
                <Text style={styles.menuItemLabel}>{item.label}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.menuFooter}>
            <Text style={styles.footerText}>Limkokwing University</Text>
            <Text style={styles.footerSubtext}>Lesotho Campus</Text>
          </View>
        </LinearGradient>
      </Animated.View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "#000",
  },
  overlayTouch: {
    flex: 1,
  },
  menuContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    width: MENU_WIDTH,
    height: "100%",
    backgroundColor: "#0A1E3C",
    elevation: 10,
    shadowColor: "#000",
    shadowOffset: { width: 5, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
  },
  menuGradient: {
    flex: 1,
    padding: 20,
  },
  closeButton: {
    position: "absolute",
    top: 50,
    right: 15,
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
  menuHeader: {
    marginTop: 70,
    marginBottom: 30,
    alignItems: "center",
  },
  logoContainer: {
    marginBottom: 15,
  },
  logoGradient: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#fff",
  },
  logoText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#0A1E3C",
  },
  welcomeText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FFD700",
  },
  menuItems: {
    flex: 1,
    gap: 10,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    backgroundColor: "rgba(255,255,255,0.05)",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "rgba(255,215,0,0.2)",
  },
  menuItemIcon: {
    width: 40,
    height: 40,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  menuItemLabel: {
    fontSize: 16,
    fontWeight: "500",
    color: "#fff",
  },
  menuFooter: {
    marginTop: 20,
    paddingTop: 20,
    alignItems: "center",
  },
  footerText: {
    fontSize: 14,
    color: "#FFD700",
    fontWeight: "600",
    marginBottom: 4,
  },
  footerSubtext: {
    fontSize: 11,
    color: "rgba(255,255,255,0.5)",
  },
});
