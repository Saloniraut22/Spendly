import React from 'react';
import { View, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function WalletLogo({ size = 100, style }) {
  const scale = size / 100; // Base size is 100

  return (
    <View style={[styles.container, { transform: [{ scale }, { rotate: '15deg' }] }, style]}>
      {/* Card sticking out at the top */}
      <View style={styles.cardContainer}>
        <LinearGradient
          colors={['#5FD4CC', '#4ECDC4', '#44A08D', '#6FCF97']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.card}
        >
          {/* Card highlight */}
          <View style={styles.cardHighlight} />
          
          {/* Magnetic strip */}
          <View style={styles.magneticStrip}>
            <LinearGradient
              colors={['#2D3142', '#1A1D2E']}
              start={{ x: 0, y: 0 }}
              end={{ x: 0, y: 1 }}
              style={styles.magneticGradient}
            />
          </View>
          
          {/* Card chip */}
          <View style={styles.cardChipContainer}>
            <LinearGradient
              colors={['#FFD700', '#FFC700', '#FFB700']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.cardChip}
            >
              <View style={styles.chipPattern}>
                <View style={styles.chipLine} />
                <View style={[styles.chipLine, { top: 4 }]} />
              </View>
            </LinearGradient>
          </View>
          
          {/* Card edge shadow */}
          <View style={styles.cardEdgeShadow} />
        </LinearGradient>
      </View>

      {/* Main wallet body */}
      <View style={styles.walletBody}>
        <LinearGradient
          colors={['#FFD4E5', '#FFC0CB', '#FFB6C1', '#FF69B4', '#FF1493', '#E61E7A']}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
          style={styles.walletGradient}
        >
          {/* Top highlight */}
          <View style={styles.walletHighlight} />
          
          {/* Wallet pocket opening */}
          <View style={styles.pocketOpening}>
            <LinearGradient
              colors={['#B4F8C8', '#A0E7E5', '#8FD9D4']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.pocketGradient}
            >
              {/* Pocket depth shadow */}
              <View style={styles.pocketShadow} />
              
              {/* Pocket highlight */}
              <View style={styles.pocketHighlight} />
            </LinearGradient>
          </View>
          
          {/* Wallet fold line */}
          <View style={styles.foldLine} />
          
          {/* Bottom edge shadow */}
          <View style={styles.walletBottomShadow} />
          
          {/* Side depth indicator */}
          <View style={styles.walletDepth} />
        </LinearGradient>
      </View>

      {/* Ground shadow */}
      <View style={styles.shadow}>
        <LinearGradient
          colors={['rgba(0, 0, 0, 0.3)', 'rgba(0, 0, 0, 0)']}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
          style={styles.shadowGradient}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 100,
    height: 100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  // Card styles
  cardContainer: {
    position: 'absolute',
    top: 5,
    right: 12,
    zIndex: 2,
  },
  card: {
    width: 45,
    height: 55,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: -2, height: 5 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 12,
  },
  cardHighlight: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 15,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },
  magneticStrip: {
    position: 'absolute',
    top: 10,
    left: 0,
    right: 0,
    height: 8,
    overflow: 'hidden',
  },
  magneticGradient: {
    width: '100%',
    height: '100%',
  },
  cardChipContainer: {
    position: 'absolute',
    bottom: 12,
    left: 8,
  },
  cardChip: {
    width: 14,
    height: 11,
    borderRadius: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.3,
    shadowRadius: 2,
  },
  chipPattern: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  chipLine: {
    position: 'absolute',
    top: 2,
    left: 2,
    right: 2,
    height: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.15)',
  },
  cardEdgeShadow: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 8,
    backgroundColor: 'rgba(0, 0, 0, 0.15)',
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
  },
  // Wallet styles
  walletBody: {
    width: 75,
    height: 65,
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 15,
    zIndex: 1,
  },
  walletGradient: {
    width: '100%',
    height: '100%',
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  walletHighlight: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  pocketOpening: {
    position: 'absolute',
    top: 12,
    left: 12,
    width: 35,
    height: 28,
    borderRadius: 6,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 1, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  pocketGradient: {
    width: '100%',
    height: '100%',
    position: 'relative',
  },
  pocketShadow: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 8,
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
  },
  pocketHighlight: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderBottomLeftRadius: 6,
    borderBottomRightRadius: 6,
  },
  foldLine: {
    position: 'absolute',
    top: '50%',
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
  },
  walletBottomShadow: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 15,
    backgroundColor: 'rgba(0, 0, 0, 0.15)',
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
  },
  walletDepth: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: 4,
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
    borderTopRightRadius: 12,
    borderBottomRightRadius: 12,
  },
  // Shadow
  shadow: {
    position: 'absolute',
    bottom: -8,
    width: 65,
    height: 10,
    borderRadius: 30,
    overflow: 'hidden',
    zIndex: 0,
  },
  shadowGradient: {
    width: '100%',
    height: '100%',
  },
});

