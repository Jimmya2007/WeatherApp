import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, ScrollView, SafeAreaView, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useState, useEffect } from 'react';
import { fetchWeatherData } from './services/weatherApi';

export default function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadWeatherData = async () => {
    try {
      setLoading(true);
      const data = await fetchWeatherData();
      setWeatherData(data);
    } catch (error) {
      console.error('Error loading weather data:', error);
      Alert.alert('Error', 'Failed to load weather data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    try {
      setRefreshing(true);
      const data = await fetchWeatherData();
      setWeatherData(data);
    } catch (error) {
      console.error('Error refreshing weather data:', error);
      Alert.alert('Error', 'Failed to refresh weather data. Please try again.');
    } finally {
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadWeatherData();
  }, []);

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#6a5acd" />
          <Text style={styles.loadingText}>Loading weather data...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (!weatherData) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Failed to load weather data</Text>
          <TouchableOpacity style={styles.retryButton} onPress={loadWeatherData}>
            <Text style={styles.retryButtonText}>Retry</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        
        
        <LinearGradient
          colors={['#4c4c7d', '#6a5acd', '#9370db']}
          style={styles.mainCard}
        >
          
          <View style={styles.header}>
            <View>
              <Text style={styles.location}>{weatherData.location}</Text>
              <Text style={styles.time}>As of {weatherData.currentTime}</Text>
            </View>
            <TouchableOpacity 
              style={styles.refreshButton} 
              onPress={handleRefresh}
              disabled={refreshing}
            >
              {refreshing ? (
                <ActivityIndicator size="small" color="white" />
              ) : (
                <Text style={styles.refreshIcon}>🔄</Text>
              )}
            </TouchableOpacity>
          </View>

          
          <View style={styles.mainTemp}>
            <View style={styles.temperatureContainer}>
              <Text style={styles.temperature}>{weatherData.temperature}°</Text>
              <Text style={styles.temperatureUnit}>F</Text>
            </View>
            <View style={styles.weatherIcon}>
              <Text style={styles.iconText}>{weatherData.weatherIcon}</Text>
            </View>
          </View>

          
          <Text style={styles.description}>{weatherData.condition.charAt(0).toUpperCase() + weatherData.condition.slice(1)}</Text>
          <Text style={styles.dayNight}>Day {weatherData.dailyHigh}° • Night {weatherData.dailyLow}°</Text>

          
          <View style={styles.alertButton}>
            <Text style={styles.alertText}>🟠 RIP CURRENT STATE...</Text>
            <Text style={styles.moreText}>+1 MORE</Text>
          </View>
        </LinearGradient>

        
        <View style={styles.detailsSection}>
          <Text style={styles.sectionTitle}>Weather Today in {weatherData.location}</Text>
          
          
          <View style={styles.feelsLikeSection}>
            <Text style={styles.feelsLikeLabel}>Feels Like</Text>
            <Text style={styles.feelsLikeTemp}>{weatherData.feelsLike}°<Text style={styles.temperatureUnit}>F</Text></Text>
            <View style={styles.sunTimes}>
              <View style={styles.sunTime}>
                <Text style={styles.sunIcon}>🌅</Text>
                <Text style={styles.sunTimeText}>{weatherData.sunrise}</Text>
              </View>
              <View style={styles.sunTime}>
                <Text style={styles.sunIcon}>🌇</Text>
                <Text style={styles.sunTimeText}>{weatherData.sunset}</Text>
              </View>
            </View>
          </View>

          {/* Weather Metrics Grid */}
          <View style={styles.metricsGrid}>
            <View style={styles.metricRow}>
              <View style={styles.metric}>
                <Text style={styles.metricIcon}>🌡️</Text>
                <Text style={styles.metricLabel}>High / Low</Text>
                <Text style={styles.metricValue}>{weatherData.dailyHigh}°/{weatherData.dailyLow}°</Text>
              </View>
              <View style={styles.metric}>
                <Text style={styles.metricIcon}>💨</Text>
                <Text style={styles.metricLabel}>Wind</Text>
                <Text style={styles.metricValue}>{weatherData.windSpeed} mph</Text>
              </View>
            </View>
            
            <View style={styles.metricRow}>
              <View style={styles.metric}>
                <Text style={styles.metricIcon}>💧</Text>
                <Text style={styles.metricLabel}>Humidity</Text>
                <Text style={styles.metricValue}>{weatherData.humidity}%</Text>
              </View>
              <View style={styles.metric}>
                <Text style={styles.metricIcon}>🌡️</Text>
                <Text style={styles.metricLabel}>Dew Point</Text>
                <Text style={styles.metricValue}>{weatherData.dewPoint}°</Text>
              </View>
            </View>
            
            <View style={styles.metricRow}>
              <View style={styles.metric}>
                <Text style={styles.metricIcon}>📊</Text>
                <Text style={styles.metricLabel}>Pressure</Text>
                <Text style={styles.metricValue}>{weatherData.pressure} in</Text>
              </View>
              <View style={styles.metric}>
                <Text style={styles.metricIcon}>☀️</Text>
                <Text style={styles.metricLabel}>UV Index</Text>
                <Text style={styles.metricValue}>{weatherData.uvIndex}</Text>
              </View>
            </View>
            
            <View style={styles.metricRow}>
              <View style={styles.metric}>
                <Text style={styles.metricIcon}>👁️</Text>
                <Text style={styles.metricLabel}>Visibility</Text>
                <Text style={styles.metricValue}>{weatherData.visibility} mi</Text>
              </View>
              <View style={styles.metric}>
                <Text style={styles.metricIcon}>{weatherData.moonPhaseEmoji}</Text>
                <Text style={styles.metricLabel}>Moon Phase</Text>
                <Text style={styles.metricValue}>{weatherData.moonPhase}</Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollView: {
    flex: 1,
  },
  mainCard: {
    margin: 16,
    borderRadius: 16,
    padding: 20,
    marginBottom: 8,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  refreshButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  refreshIcon: {
    fontSize: 20,
    color: 'white',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#666',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  errorText: {
    fontSize: 18,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
  },
  retryButton: {
    backgroundColor: '#6a5acd',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  retryButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  location: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
  time: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 14,
  },
  mainTemp: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  temperatureContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginRight: 20,
  },
  temperature: {
    color: 'white',
    fontSize: 72,
    fontWeight: '300',
  },
  weatherIcon: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconText: {
    fontSize: 48,
  },
  description: {
    color: 'white',
    fontSize: 18,
    fontWeight: '500',
    marginBottom: 5,
  },
  dayNight: {
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: 16,
    marginBottom: 20,
  },
  alertButton: {
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    borderRadius: 8,
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  alertText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '500',
  },
  moreText: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 12,
  },
  detailsSection: {
    backgroundColor: 'white',
    margin: 16,
    marginTop: 8,
    borderRadius: 16,
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 20,
  },
  feelsLikeSection: {
    marginBottom: 30,
  },
  feelsLikeLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  feelsLikeTemp: {
    fontSize: 48,
    fontWeight: '300',
    color: '#333',
    marginBottom: 15,
  },
  sunTimes: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sunTime: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sunIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  sunTimeText: {
    fontSize: 16,
    color: '#333',
  },
  metricsGrid: {
    gap: 15,
  },
  metricRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  metric: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  metricIcon: {
    fontSize: 16,
    marginRight: 12,
    width: 20,
  },
  metricLabel: {
    flex: 1,
    fontSize: 10,
    color: '#666',
  },
  metricValue: {
    fontSize: 12,
    fontWeight: '400',
    color: '#333',
  },
  temperatureUnit: {
    fontSize: 24,
    fontWeight: '300',
    color: 'white',
    marginTop: 17,
    marginLeft: 4,
  },
});
