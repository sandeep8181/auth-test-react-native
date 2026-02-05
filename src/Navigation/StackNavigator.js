// import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import SplashScreen from '../Screen/SplashScreen';
import LoginScreen from '../Screen/LoginScreen';
import ForgotScreen from '../Screen/ForgotScreen';
import HomeScreen from '../Screen/HomeScreen';
import OTPScreen from '../Screen/OTPScreen';


const Stack = createNativeStackNavigator();

const StackNavigator = () => {

    return (

        <NavigationContainer>
            <Stack.Navigator
                initialRouteName="SplashScreen"
                screenOptions={{ headerShown: false }}

            >
                <Stack.Screen
                    name="SplashScreen"
                    component={SplashScreen}
                    options={{ headerShown: false }}

                />

                <Stack.Screen
                    name="LoginScreen"
                    component={LoginScreen}
                    options={{ headerShown: false }}

                />
                <Stack.Screen
                    name="ForgotScreen"
                    component={ForgotScreen}
                    options={{ headerShown: false }}

                />

                <Stack.Screen
                    name="HomeScreen"
                    component={HomeScreen}
                    options={{ headerShown: false }}

                />
                 <Stack.Screen
                    name="OTPScreen"
                    component={OTPScreen}
                    options={{ headerShown: false }}

                />



            </Stack.Navigator>


        </NavigationContainer>

    )
}

export default StackNavigator

// const styles = StyleSheet.create({})