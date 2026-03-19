import {
  StyleSheet,
  Text,
  View,
  FlatList,
  ScrollView,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
} from 'react-native';
import React, { useCallback, useState } from 'react';
import * as Animatable from 'react-native-animatable';
import LinearGradient from 'react-native-linear-gradient';
import axios from 'axios';
import { SafeAreaView } from 'react-native-safe-area-context';

const useMealQuery = () => {
  const [messages, setMessages] = useState<
    { text: string; isUser?: boolean; isLoading?: boolean }[]
  >([
    {
      text: "Hi! I'm your AI-powered copilot in the kitchen! I can help you discover recipes, improve your skills, and solve cooking conundrums. Ask me about techniques, ingredients (e.g., 'chicken rice'), or recipe ideas (e.g., 'How to cook pasta al dente')!",
    },
  ]);

  const [inputText, setInputText] = useState('');
  const [isThinking, setIsThinking] = useState(false);

  const handleQuery = useCallback(async (query: string) => {
    setInputText('');
    setIsThinking(true);

    setMessages(prev => [
      ...prev,
      { text: query, isUser: true },
      { text: '', isLoading: true },
    ]);

    const response = await getAIResponse(query);

    setIsThinking(false);

    setMessages(prev => {
      const newMessages = [...prev];
      newMessages[newMessages.length - 1] = { text: response.trim() };
      return newMessages;
    });
  }, []);

  const getAIResponse = async (query: string) => {
    try {
      let q = query.toLowerCase();

      // 🔥 detect kiểu input
      let keyword = '';

      if (q.includes('chicken') || q.includes('gà')) keyword = 'chicken';
      else if (q.includes('beef') || q.includes('bò')) keyword = 'beef';
      else if (q.includes('rice') || q.includes('cơm')) keyword = 'rice';
      else if (q.includes('pasta')) keyword = 'pasta';
      else keyword = q.split(' ')[0]; // fallback

      // 👉 gọi MealDB theo keyword
      const url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${keyword}`;
      const response = await axios.get(url);

      if (!response.data.meals) {
        return "Sorry, I couldn't find a matching dish 😢";
      }

      const meal = response.data.meals[0];

      let reply = `👉 Based on your ingredients, here's a suggestion:\n\n`;
      reply += `🍽 Dish: ${meal.strMeal}\n`;
      reply += `🌍 Cuisine: ${meal.strArea}\n\n`;
      reply += `📌 Instructions:\n${meal.strInstructions.substring(0, 300)}...\n\n`;
      reply += `💡 Tip: Feel free to add your favorite spices to enhance the flavor!`;

      // typing effect
      let full = '';
      const delayPerChar = 20;
      for (let i = 0; i < reply.length; i++) {
        await new Promise<void>((resolve) => setTimeout(resolve, delayPerChar));
        full += reply[i];
        setMessages(prev => {
          const newMessages = [...prev];
          newMessages[newMessages.length - 1] = { text: full };
          return newMessages;
        });
      }

      return full;

    } catch (error: any) {
      console.log(error);
      return "Oops! Something went wrong 😢 Please try again later.";
    }
  };
  return { messages, inputText, setInputText, isThinking, handleQuery };
};

const MealQueryScreen = () => {
  const { messages, inputText, setInputText, isThinking, handleQuery } =
    useMealQuery();
  const hardcodedQueries = [
    'Give me a recipe I can pair or make with Dr Pepper Blackberry!',
    'Can you suggest a classic Greek salad recipe?',
    'Suggest a recipe with chicken rice.',
  ];
  const renderMessage = ({
    item,
  }: {
    item: { text: string; isUser?: boolean; isLoading?: boolean };
  }) => {
    if (item.isLoading) {
      return (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="small" color="#ff2d55" />
          <Text style={styles.loadingText}>Thinking</Text>
          <Text style={styles.dots}>...</Text>
        </View>
      );
    }

    return (
      <Animatable.View
        animation={'fadeInUp'}
        duration={600}
        easing="ease-in-out"
        style={[
          styles.message,
          item?.isUser ? styles.userMessage : styles.systemMessage,
        ]}>
        <Text style={styles.messageText}>{item?.text}</Text>
      </Animatable.View>
    );
  };

  const handleSend = async () => {
    if (!inputText.trim()) return;
    await handleQuery(inputText);
  };
  return (
    <SafeAreaView style={styles.safeArea}>
      <LinearGradient colors={['#fff0f5', '#ffe4e1']} style={styles.gradient}>
        <FlatList
          data={messages}
          renderItem={renderMessage}
          keyExtractor={(item, index) => index.toString()}
          contentContainerStyle={styles.chatContainer}
        />

        <View style={styles.suggestionContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {hardcodedQueries.map((query, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => handleQuery(query)}
                style={styles.suggestionButton}>
                <Text style={styles.suggestionText}>{query}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            value={inputText}
            onChangeText={setInputText}
            placeholder="Ask me anything about food..."
            placeholderTextColor="#666"
            onSubmitEditing={handleSend}
            editable={!isThinking}
          />
          <TouchableOpacity onPress={handleSend} style={styles.sendButton}>
            <Text style={styles.sendText}>Send</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
};

export default MealQueryScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  chatContainer: {
    padding: 15,
    paddingBottom: 10,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#eee',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    elevation: 2,
  },
  sendButton: {
    backgroundColor: '#ff2d55',
    padding: 10,
    borderRadius: 20,
    marginLeft: 10,
  },
  dots: {
    color: '#ff2d55',
    fontSize: 20
  },
  sendText: {
    color: 'white',
    fontWeight: 'bold',
  },
  suggestionContainer: {
    paddingHorizontal: 15,
    paddingBottom: 10,
  },
  suggestionButton: {
    backgroundColor: 'white',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 20,
    marginLeft: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    elevation: 2,
  },
  suggestionText: {
    fontSize: 14,
    color: '#333',
    maxWidth: 200,
  },
  input: {
    flex: 1,
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 15,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#fff',
    borderRadius: 15,
    marginVertical: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  loadingText: {
    fontSize: 16,
    color: '#333',
    marginLeft: 5,
  },
  message: {
    padding: 15,
    borderRadius: 15,
    marginVertical: 5,
    maxWidth: '80%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  systemMessage: {
    backgroundColor: 'white',
    alignSelf: 'flex-start',
  },
  userMessage: {
    backgroundColor: '#007AFF',
    alignSelf: 'flex-end',
  },
  messageText: {
    fontSize: 16,
    color: '#333',
    lineHeight: 24,
  },
  dot: {
    fontSize: 16,
    color: '#ff2d55',
  },
});
