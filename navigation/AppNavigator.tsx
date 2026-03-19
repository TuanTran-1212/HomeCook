import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react'
import HomeScreen from '../screens/HomeScreen';
import MealPlansScreen from '../screens/MealPlansScreen';
import CommunityScreen from '../screens/CommunityScreen';
import ProfileScreen from '../screens/ProfileScreen';
import Ionicons from '@react-native-vector-icons/ionicons';
import DishDetailScreen from '../screens/DishDetailScreen';
import MealPlansDetailScreen from '../screens/MealPlansDetailScreen';
import LoginScreen from '../screens/LoginScreen';
import AddPostScreen from '../screens/AddPostScreen';
import CommentsScreen from '../screens/CommentScreen';
import MealQueryScreen from '../screens/MealQueryScreen';

const Tab = createBottomTabNavigator();
export type RootStackParamList = {
  Home: undefined;
  DishDetail: { id: string };
  MealPlans: undefined;
  MealPlanDetail: { plan: any };
  Community: undefined;
  Profile: undefined;
  Login: undefined;
  Comment: { postId: string };
  AddPost: undefined;
  Meal: undefined;
};

const HomeStack = createNativeStackNavigator<RootStackParamList>();
const MealPlansStack = createNativeStackNavigator<RootStackParamList>();
const CommunityStack = createNativeStackNavigator<RootStackParamList>();
const ProfileStack = createNativeStackNavigator<RootStackParamList>();

const HomeStackScreen = () => (
    <HomeStack.Navigator screenOptions={{ headerShown: false }}>
        <HomeStack.Screen name="Home" component={HomeScreen} />
        <HomeStack.Screen name="DishDetail" component={DishDetailScreen} />
        <MealPlansStack.Screen name="Meal" component={MealQueryScreen} />
    </HomeStack.Navigator>
)
const MealPlansStackScreen = () => (
    <MealPlansStack.Navigator screenOptions={{ headerShown: false }}>
        <MealPlansStack.Screen name="MealPlans" component={MealPlansScreen} />
        <MealPlansStack.Screen name="MealPlanDetail" component={MealPlansDetailScreen} />
        <MealPlansStack.Screen name="DishDetail" component={DishDetailScreen} />
        

    </MealPlansStack.Navigator>
)

const CommunityStackScreen = () => (
    <CommunityStack.Navigator screenOptions={{ headerShown: false }}>
        <CommunityStack.Screen name="Community" component={CommunityScreen} />
        <CommunityStack.Screen name="AddPost" component={AddPostScreen} />
        <CommunityStack.Screen name="Comment" component={CommentsScreen} />

    </CommunityStack.Navigator>
)
const ProfileStackScreen = () => (
    <ProfileStack.Navigator screenOptions={{ headerShown: false }}>
        <ProfileStack.Screen name="Profile" component={ProfileScreen} />
        <ProfileStack.Screen name="Login" component={LoginScreen} />
    </ProfileStack.Navigator>
)

const BottomTabNavigator = () => {
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                tabBarIcon: ({ focused, color, size }) => {
                    let iconName;
                    if (route.name === "Home") {
                        iconName = focused ? "home" : "home-outline";
                    } else if (route.name === "MealPlans") {
                        iconName = focused ? "restaurant" : "restaurant-outline";
                    } else if (route.name === "Community") {
                        iconName = focused ? "people" : "people-outline";
                    } else if (route.name === "Profile") {
                        iconName = focused ? "person" : "person-outline";
                    }
                    return <Ionicons name={iconName as any} size={size} color={color} />;
                },
                tabBarActiveTintColor: "#007AFF",
                tabBarInactiveTintColor: "#666",
                headerShown: false,
            })}>
            <Tab.Screen name="Home" component={HomeStackScreen} />
            <Tab.Screen name="MealPlans" component={MealPlansStackScreen} />
            <Tab.Screen name="Community" component={CommunityStackScreen} />
            <Tab.Screen name="Profile" component={ProfileStackScreen} />
        </Tab.Navigator>
    )
}

export default BottomTabNavigator;