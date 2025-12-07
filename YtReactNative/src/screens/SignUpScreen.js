import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const SignUpScreen = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Text style={styles.header}>BOTANIC CARE 360</Text>
      <Text style={styles.welcomeText}>Welcome to Botanic Care 360</Text>

      <TextInput style={styles.input} placeholder="Full Name" />
      <TextInput style={styles.input} placeholder="Email" keyboardType="email-address" />
      <TextInput style={styles.input} placeholder="Password" secureTextEntry={true} />
      <TextInput style={styles.input} placeholder="Phone" keyboardType="phone-pad" />

      <TouchableOpacity
        style={styles.signUpButton}
        onPress={() => navigation.navigate('Dashboard')} // Navigate to Dashboard
      >
        <Text style={styles.signUpText}>Sign Up</Text>
      </TouchableOpacity>

      <Text style={styles.orText}>Or sign up with</Text>
      <View style={styles.socialContainer}>
        <TouchableOpacity style={styles.socialButton}>
          <Text style={styles.socialText}>Google</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.socialButton}>
          <Text style={styles.socialText}>Facebook</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.loginText}>Already have an account? Log In</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', padding: 20, backgroundColor: '#fff' },
  header: { fontSize: 20, fontWeight: 'bold', marginTop: 20 },
  welcomeText: { fontSize: 24, fontWeight: 'bold', marginVertical: 20 },
  input: {
    width: '100%',
    height: 50,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 5,
    paddingHorizontal: 10,
    backgroundColor: '#f1f8f5',
    marginBottom: 15,
  },
  signUpButton: {
    backgroundColor: '#28a745',
    width: '100%',
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  signUpText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  orText: { marginVertical: 20, color: '#555' },
  socialContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '60%',
  },
  socialButton: {
    backgroundColor: '#f1f8f5',
    width: '45%',
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  socialText: { color: '#333', fontSize: 16 },
  loginText: {
    marginTop: 20,
    color: '#555',
    textDecorationLine: 'underline',
  },
});

export default SignUpScreen;
