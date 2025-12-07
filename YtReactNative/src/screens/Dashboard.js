import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet, Dimensions } from 'react-native';

import Plant1 from '../assets/images/dashboardplant1.jpg';
import Plant2 from '../assets/images/dashboardplant2.jpg';
import Plant3 from '../assets/images/dashboardplant3.jpg';

const { width } = Dimensions.get('window');

const DashboardScreen = () => {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerText}>Botanic Care 360</Text>
        <Text style={styles.settingsIcon}>⚙️</Text>
      </View>

      {/* Welcome Text */}
      <Text style={styles.welcomeText}>Welcome back, Athar</Text>

      {/* Quick Actions */}
      <Text style={styles.sectionTitle}>Quick Actions</Text>
      <View style={styles.quickActions}>
        <TouchableOpacity style={styles.addPlantButton}>
          <Text style={styles.buttonText}>Add Plant</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.viewPlantsButton}>
          <Text style={styles.buttonText}>View All Plants</Text>
        </TouchableOpacity>
      </View>

      {/* Plant Health Overview */}
      <Text style={styles.sectionTitle}>Plant Health Overview</Text>
      <View style={styles.healthOverview}>
        <View style={styles.healthText}>
          <Text style={styles.healthItem}>Humidity</Text>
          <Text style={styles.healthValue}>Optimal</Text>
          <Text style={styles.healthDetail}>50-60%</Text>
          <Text style={styles.healthItem}>Temperature</Text>
          <Text style={styles.healthValue}>Optimal</Text>
          <Text style={styles.healthDetail}>20-25°C</Text>
          <Text style={styles.healthItem}>Light</Text>
          <Text style={styles.healthValue}>Sufficient</Text>
          <Text style={styles.healthDetail}>8 hours of sunlight</Text>
        </View>
        <View style={styles.healthImages}>
          <Image source={Plant1} style={styles.healthImage} />
          <Image source={Plant2} style={styles.healthImage} />
          <Image source={Plant3} style={styles.healthImage} />
        </View>
      </View>

      {/* Chatbot Button */}
      <TouchableOpacity style={styles.chatButton}>
        <Text style={styles.chatIcon}>⋮</Text>
      </TouchableOpacity>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <View style={styles.navItem}>
          <Text style={styles.navText}>Home</Text>
        </View>
        <View style={styles.navItem}>
          <Text style={styles.navText}>Disease Detection</Text>
        </View>
        <View style={styles.navItem}>
          <Text style={styles.navText}>Insights</Text>
        </View>
        <View style={styles.navItem}>
          <Text style={styles.navText}>Settings</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 40, 
    backgroundColor: '#fff',
    paddingBottom: 120, 
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20, 
  },
  headerText: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  settingsIcon: {
    fontSize: 22,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 25, 
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginVertical: 12,
    color: '#333',
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 25,
  },
  addPlantButton: {
    backgroundColor: '#c8e6c9',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 20,
  },
  viewPlantsButton: {
    backgroundColor: '#e0f2f1',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 20,
  },
  buttonText: {
    color: '#333',
    fontSize: 16,
  },
  healthOverview: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  healthText: {
    width: '50%',
  },
  healthItem: {
    fontSize: 16,
    marginBottom: 5,
    color: '#666',
  },
  healthValue: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  healthDetail: {
    fontSize: 14,
    color: '#888',
    marginBottom: 15,
  },
  healthImages: {
    width: '40%',
  },
  healthImage: {
    width: '100%',
    height: 80,
    borderRadius: 10,
    marginBottom: 15,
    resizeMode: 'cover',
  },
  chatButton: {
    position: 'absolute',
    bottom: 100,
    right: 20,
    backgroundColor: '#c8e6c9',
    borderRadius: 25,
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  chatIcon: {
    fontSize: 24,
    color: '#333',
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 20, 
    borderTopWidth: 1,
    borderTopColor: '#eee',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
  },
  navItem: {
    alignItems: 'center',
  },
  navText: {
    fontSize: 16, 
    color: '#333',
  },
});

export default DashboardScreen;
