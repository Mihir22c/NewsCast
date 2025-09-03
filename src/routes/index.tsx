import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import HomeScreen from '../screens/Home';
import ArticleDetailsScreen from '../screens/ArticleDetails';
import InShortsFeedScreen from '../screens/InShortsFeed';

const Stack = createNativeStackNavigator();

export const Routes = () => {
    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName="Home" screenOptions={{ headerShown: false }}>
                <Stack.Screen name="Home" component={HomeScreen} />
                <Stack.Screen name="ArticleDetails" component={ArticleDetailsScreen} />
                <Stack.Screen name="InShortsFeed" component={InShortsFeedScreen} />

            </Stack.Navigator>
        </NavigationContainer>
    );
};
