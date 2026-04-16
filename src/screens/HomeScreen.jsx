import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
  RefreshControl,
  Platform,
  Alert,
} from 'react-native';

// ─── COLORS (inline since we're not importing from utils) ─────────────────────
const COLORS = {
  primary: '#FE7743',
  white:   '#FFFFFF',
  dark:    '#1A1A2E',
  gray:    '#7A7A9D',
};

// ─── NASHIK MOCK DATA ─────────────────────────────────────────────────────────
const NASHIK_PLACES = [
  // ── RELIGIOUS ──────────────────────────────────────────────────────────────
  {
    place_id: 1,
    name: 'Trimbakeshwar Temple',
    city: 'Nashik',
    category: 'religious',
    avg_rating: 4.8,
    popularity_score: 98,
    tags: ['Jyotirlinga', 'Shiva', 'Ancient'],
    description: 'One of the 12 sacred Jyotirlingas of Lord Shiva, this ancient temple draws millions of pilgrims every year.',
  },
  {
    place_id: 2,
    name: 'Kalaram Temple',
    city: 'Nashik',
    category: 'religious',
    avg_rating: 4.7,
    popularity_score: 90,
    tags: ['Ram Mandir', 'Black Stone', 'Historic'],
    description: 'Famous for its black stone idol of Lord Rama, this temple was a significant site during Mahatma Gandhi\'s satyagraha movement.',
  },
  {
    place_id: 3,
    name: 'Sita Gumpha',
    city: 'Nashik',
    category: 'religious',
    avg_rating: 4.5,
    popularity_score: 80,
    tags: ['Ramayana', 'Cave', 'Pilgrimage'],
    description: 'A small cave believed to be the place where Sita stayed during the Ramayana exile period.',
  },
  {
    place_id: 4,
    name: 'Muktidham Temple',
    city: 'Nashik',
    category: 'religious',
    avg_rating: 4.6,
    popularity_score: 85,
    tags: ['White Marble', 'Replicas', 'Spiritual'],
    description: 'A stunning white marble temple complex with replicas of 12 Jyotirlingas from across India.',
  },
  {
    place_id: 5,
    name: 'Ramkund',
    city: 'Nashik',
    category: 'religious',
    avg_rating: 4.4,
    popularity_score: 88,
    tags: ['Holy Kund', 'Godavari', 'Kumbh Mela'],
    description: 'A sacred tank on the banks of Godavari River, believed to preserve ashes and immerse them in the holy waters.',
  },

  // ── HISTORICAL ─────────────────────────────────────────────────────────────
  {
    place_id: 6,
    name: 'Pandavleni Caves',
    city: 'Nashik',
    category: 'historical',
    avg_rating: 4.6,
    popularity_score: 87,
    tags: ['Buddhist', 'Rock-Cut', '2nd Century'],
    description: 'A group of 24 rock-cut caves dating back to the 2nd century BCE, built by Buddhist monks with stunning carvings.',
  },
  {
    place_id: 7,
    name: 'Nashik Fort (Ramsej Fort)',
    city: 'Nashik',
    category: 'historical',
    avg_rating: 4.3,
    popularity_score: 75,
    tags: ['Maratha', 'Fort', 'Trekking'],
    description: 'A historic Maratha fort with panoramic views, famous for its role during battles against Mughal forces.',
  },
  {
    place_id: 8,
    name: 'Coin Museum',
    city: 'Nashik',
    category: 'historical',
    avg_rating: 4.2,
    popularity_score: 65,
    tags: ['Museum', 'Coins', 'Heritage'],
    description: 'India\'s largest coin museum with over 1 lakh coins spanning centuries, managed by India Security Press.',
  },
  {
    place_id: 9,
    name: 'Nandur Madhmeshwar Bird Sanctuary',
    city: 'Nashik',
    category: 'historical',
    avg_rating: 4.4,
    popularity_score: 70,
    tags: ['Heritage', 'Dam', 'Birds'],
    description: 'A protected wetland sanctuary at the confluence of Godavari and Kadwa rivers, designated a Ramsar site.',
  },

  // ── NATURE ────────────────────────────────────────────────────────────────
  {
    place_id: 10,
    name: 'Dugarwadi Waterfall',
    city: 'Nashik',
    category: 'nature',
    avg_rating: 4.5,
    popularity_score: 82,
    tags: ['Waterfall', 'Monsoon', 'Trek'],
    description: 'A breathtaking 120-foot waterfall hidden inside a dense forest valley, best visited during monsoon season.',
  },
  {
    place_id: 11,
    name: 'Gangapur Dam',
    city: 'Nashik',
    category: 'nature',
    avg_rating: 4.3,
    popularity_score: 78,
    tags: ['Dam', 'Sunset', 'Picnic'],
    description: 'A scenic dam on the Godavari river surrounded by lush greenery, perfect for evening picnics and sunsets.',
  },
  {
    place_id: 12,
    name: 'Anjneri Hill',
    city: 'Nashik',
    category: 'nature',
    avg_rating: 4.6,
    popularity_score: 84,
    tags: ['Birthplace Hanuman', 'Trek', 'Sunrise'],
    description: 'Believed to be the birthplace of Lord Hanuman, this forested hill offers a stunning sunrise trek experience.',
  },
  {
    place_id: 13,
    name: 'Vaitarna Lake',
    city: 'Nashik',
    category: 'nature',
    avg_rating: 4.4,
    popularity_score: 73,
    tags: ['Lake', 'Serene', 'Photography'],
    description: 'A serene reservoir surrounded by the Sahyadri mountain ranges, ideal for photography and quiet escapes.',
  },
  {
    place_id: 14,
    name: 'Sula Vineyards',
    city: 'Nashik',
    category: 'nature',
    avg_rating: 4.7,
    popularity_score: 91,
    tags: ['Vineyard', 'Wine', 'Scenic'],
    description: 'India\'s most famous vineyard set against rolling hills, offering wine tours, tastings, and vineyard walks.',
  },

  // ── ADVENTURE ─────────────────────────────────────────────────────────────
  {
    place_id: 15,
    name: 'Harihar Fort Trek',
    city: 'Nashik',
    category: 'adventure',
    avg_rating: 4.8,
    popularity_score: 95,
    tags: ['Rock Cut Steps', 'Vertical Climb', 'Thrilling'],
    description: 'Famous for its near-vertical rock-cut steps carved into the cliff face — one of Maharashtra\'s most thrilling treks.',
  },
  {
    place_id: 16,
    name: 'Brahmagiri Trek',
    city: 'Nashik',
    category: 'adventure',
    avg_rating: 4.6,
    popularity_score: 85,
    tags: ['Godavari Origin', 'Monsoon Trek', 'Camping'],
    description: 'Trek to the origin of Godavari River atop Brahmagiri hill with dense forest cover and misty valleys.',
  },
  {
    place_id: 17,
    name: 'Kalsubai Peak Trek',
    city: 'Nashik',
    category: 'adventure',
    avg_rating: 4.7,
    popularity_score: 92,
    tags: ['Highest Peak', 'Maharashtra', 'Sunrise'],
    description: 'Standing at 1646m, Kalsubai is the highest peak in Maharashtra, offering spectacular 360° panoramic views.',
  },
  {
    place_id: 18,
    name: 'Anjaneri Trek',
    city: 'Nashik',
    category: 'adventure',
    avg_rating: 4.4,
    popularity_score: 76,
    tags: ['Weekend Trek', 'Forest', 'Moderate'],
    description: 'A moderate-level weekend trek through thick forests with rocky terrain, rewarding views at every turn.',
  },
  {
    place_id: 19,
    name: 'Darna Dam Water Sports',
    city: 'Nashik',
    category: 'adventure',
    avg_rating: 4.3,
    popularity_score: 72,
    tags: ['Water Sports', 'Boating', 'Kayaking'],
    description: 'Experience thrilling water sports including kayaking, boating and speed rides on the expansive Darna reservoir.',
  },
];

// ─── Constants ────────────────────────────────────────────────────────────────
const CATEGORIES = [
  { label: 'All',         value: 'all',         emoji: '✨' },
  { label: 'Religious',   value: 'religious',   emoji: '🕌' },
  { label: 'Historical',  value: 'historical',  emoji: '🏛️' },
  { label: 'Nature',      value: 'nature',      emoji: '🌿' },
  { label: 'Adventure',   value: 'adventure',   emoji: '🧗' },
];

const CATEGORY_COLORS = {
  historical: '#C25E2A',
  nature:     '#2E7D5E',
  adventure:  '#FE7743',
  religious:  '#447D9B',
  beach:      '#1A6E8E',
  food:       '#D94F2B',
  cultural:   '#B8621A',
  museum:     '#4A6741',
  wellness:   '#2A8A7E',
  shopping:   '#C4442A',
  nightlife:  '#273F4F',
};

const CATEGORY_BG = {
  historical: '#FFF3ED',
  nature:     '#EDFAF4',
  adventure:  '#FFF3ED',
  religious:  '#EDF4FA',
};

// ─── Sub-components ───────────────────────────────────────────────────────────

const CategoryChip = ({ item, selected, onPress }) => (
  <TouchableOpacity
    onPress={onPress}
    activeOpacity={0.7}
    style={[styles.categoryChip, selected && styles.categoryChipSelected]}
  >
    <Text style={styles.categoryEmoji}>{item.emoji}</Text>
    <Text style={[styles.categoryLabel, selected && styles.categoryLabelSelected]}>
      {item.label}
    </Text>
  </TouchableOpacity>
);

const StarRating = ({ rating }) => {
  const full  = Math.floor(rating || 0);
  const empty = 5 - full;
  return (
    <Text style={styles.stars}>
      {'★'.repeat(full)}{'☆'.repeat(empty)}{' '}
      <Text style={styles.ratingText}>{(rating || 0).toFixed(1)}</Text>
    </Text>
  );
};

const PlaceCard = ({ item, onPress, onSave, onRoute, saved }) => {
  const catColor = CATEGORY_COLORS[item.category] || COLORS.primary;
  const catBg    = CATEGORY_BG[item.category]    || '#FFF3ED';
  const catEmoji = CATEGORIES.find(c => c.value === item.category)?.emoji || '📍';

  return (
    <TouchableOpacity style={styles.placeCard} onPress={onPress} activeOpacity={0.92}>
      {/* Cover */}
      <View style={[styles.cardCover, { backgroundColor: catBg }]}>
        <Text style={styles.cardCoverEmoji}>{catEmoji}</Text>

        <View style={styles.popularityBadge}>
          <Text style={styles.popularityText}>🔥 {Math.round(item.popularity_score || 0)}</Text>
        </View>

        <TouchableOpacity
          style={[styles.saveButton, saved && styles.saveButtonActive]}
          onPress={onSave}
          activeOpacity={0.8}
        >
          <Text style={{ fontSize: 16, color: saved ? COLORS.primary : COLORS.white }}>
            {saved ? '★' : '☆'}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.cardBody}>
        <View style={[styles.categoryTag, { backgroundColor: catColor + '18' }]}>
          <Text style={[styles.categoryTagText, { color: catColor }]}>
            {item.category.toUpperCase()}
          </Text>
        </View>

        <Text style={styles.placeName} numberOfLines={1}>{item.name}</Text>
        <Text style={styles.placeCity}>📍 {item.city}</Text>
        <StarRating rating={item.avg_rating} />

        {item.description && (
          <Text style={styles.placeDesc} numberOfLines={2}>{item.description}</Text>
        )}

        {item.tags?.length > 0 && (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tagsRow}>
            {item.tags.slice(0, 3).map((tag, i) => (
              <View key={i} style={styles.tag}>
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            ))}
          </ScrollView>
        )}

        <View style={styles.cardActions}>
          <TouchableOpacity style={styles.actionBtnOutline} onPress={onSave} activeOpacity={0.8}>
            <Text style={styles.actionBtnOutlineText}>{saved ? '★ Saved' : '☆ Save'}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBtnFill} onPress={onRoute} activeOpacity={0.8}>
            <Text style={styles.actionBtnFillText}>🗺️ Route</Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
};

// ─── Main HomeScreen ──────────────────────────────────────────────────────────

const HomeScreen = ({ navigation }) => {
  // Mock user — replace with useAuth() when context is wired
  const user = { name: 'Traveler', city: 'Nashik', id: 1 };

  const [activeCategory, setActiveCategory] = useState('all');
  const [savedPlaces, setSavedPlaces]       = useState(new Set());
  const [refreshing, setRefreshing]         = useState(false);
  const [displayData, setDisplayData]       = useState(NASHIK_PLACES);

  // Filter mock data by category
  useEffect(() => {
    if (activeCategory === 'all') {
      setDisplayData(NASHIK_PLACES);
    } else {
      setDisplayData(NASHIK_PLACES.filter(p => p.category === activeCategory));
    }
  }, [activeCategory]);

  // Simulate pull-to-refresh
  const handleRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 800);
  }, []);

  // ── Handlers ──────────────────────────────────────────────────────────────
  const handlePlacePress = (place) => {
    // navigation.navigate('PlaceDetail', { place });
    Alert.alert(place.name, place.description);
  };

  const handleSave = (place) => {
    setSavedPlaces((prev) => {
      const next = new Set(prev);
      next.has(place.place_id) ? next.delete(place.place_id) : next.add(place.place_id);
      return next;
    });
  };

  const handleRoute = (place) => {
    Alert.alert('Route to ' + place.name, 'Navigation will open here.');
    // navigation.navigate('Routes', { selectedPlaces: [place] });
  };

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <View style={styles.container}>

      {/* ── Header ── */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>📍 {user.city}</Text>
          <Text style={styles.name}>Hey, {user.name?.split(' ')[0]} 👋</Text>
        </View>
        <TouchableOpacity
          style={styles.profileButton}
          onPress={() => navigation.navigate('Profile')}
          activeOpacity={0.8}
        >
          <Text style={styles.profileIcon}>👤</Text>
        </TouchableOpacity>
      </View>

      {/* ── Search / Plan bar ── */}
      <TouchableOpacity
        style={styles.searchBar}
        onPress={() => navigation.navigate('Plan')}
        activeOpacity={0.8}
      >
        <Text style={styles.searchIcon}>🗺️</Text>
        <View style={{ flex: 1 }}>
          <Text style={styles.searchLabel}>Plan a Trip Enter Destination </Text>
          <Text style={styles.searchSub}>Explore places · interests · routes</Text>
        </View>
        <View style={styles.searchArrow}>
          <Text style={styles.searchArrowTxt}>→</Text>
        </View>
      </TouchableOpacity>

      {/* ── Category Filter ── */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoriesContainer}
        style={{ maxHeight: 56 }}
      >
        {CATEGORIES.map((item) => (
          <CategoryChip
            key={item.value}
            item={item}
            selected={activeCategory === item.value}
            onPress={() => setActiveCategory(item.value)}
          />
        ))}
      </ScrollView>

      {/* ── Section Header ── */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>
          {activeCategory === 'all'
            ? `All Places in Nashik (${displayData.length})`
            : `${CATEGORIES.find(c => c.value === activeCategory)?.label} in Nashik (${displayData.length})`}
        </Text>
        <TouchableOpacity onPress={handleRefresh} activeOpacity={0.7}>
          <Text style={styles.refreshLink}>↺ Refresh</Text>
        </TouchableOpacity>
      </View>

      {/* ── Place List ── */}
      <FlatList
        data={displayData}
        keyExtractor={(item) => item.place_id.toString()}
        renderItem={({ item }) => (
          <PlaceCard
            item={item}
            saved={savedPlaces.has(item.place_id)}
            onPress={() => handlePlacePress(item)}
            onSave={() => handleSave(item)}
            onRoute={() => handleRoute(item)}
          />
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            colors={[COLORS.primary]}
            tintColor={COLORS.primary}
          />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyEmoji}>🗺️</Text>
            <Text style={styles.emptyTitle}>No places found</Text>
            <Text style={styles.emptySubtitle}>Try a different category</Text>
          </View>
        }
      />
    </View>
  );
};

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF8F5' },

  // Header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'ios' ? 56 : 28,
    paddingBottom: 16,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: '#FFE8DE',
  },
  greeting:      { fontSize: 12, color: COLORS.gray, fontWeight: '500' },
  name:          { fontSize: 22, fontWeight: '800', color: COLORS.dark, marginTop: 2, letterSpacing: -0.5 },
  profileButton: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#FFE8DE', justifyContent: 'center', alignItems: 'center' },
  profileIcon:   { fontSize: 22 },

  // Search bar
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    marginHorizontal: 16,
    marginTop: 12,
    marginBottom: 4,
    padding: 14,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    gap: 12,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  searchIcon:     { fontSize: 22 },
  searchLabel:    { fontSize: 14, fontWeight: '700', color: COLORS.dark },
  searchSub:      { fontSize: 11, color: COLORS.gray, marginTop: 1 },
  searchArrow:    { width: 32, height: 32, borderRadius: 16, backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center' },
  searchArrowTxt: { fontSize: 16, color: COLORS.white, fontWeight: '700' },

  // Categories
  categoriesContainer: { paddingHorizontal: 12, paddingVertical: 10, gap: 8 },
  categoryChip: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 14, paddingVertical: 7,
    borderRadius: 20, backgroundColor: COLORS.white,
    borderWidth: 1.5, borderColor: '#FFD5C2', gap: 4, marginRight: 6,
  },
  categoryChipSelected: { backgroundColor: '#FFE8DE', borderColor: COLORS.primary },
  categoryEmoji:        { fontSize: 14 },
  categoryLabel:        { fontSize: 12, fontWeight: '600', color: COLORS.gray },
  categoryLabelSelected:{ color: COLORS.primary },

  // Section header
  sectionHeader: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 16, marginVertical: 8,
  },
  sectionTitle: { fontSize: 15, fontWeight: '700', color: COLORS.dark },
  refreshLink:  { fontSize: 13, color: COLORS.primary, fontWeight: '600' },

  // List
  listContent: { paddingHorizontal: 16, paddingBottom: 40, gap: 16 },

  // Place card
  placeCard: {
    backgroundColor: COLORS.white, borderRadius: 18, overflow: 'hidden',
    shadowColor: '#000', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08, shadowRadius: 12, elevation: 3,
  },
  cardCover: { height: 140, alignItems: 'center', justifyContent: 'center', position: 'relative' },
  cardCoverEmoji: { fontSize: 64 },
  popularityBadge: {
    position: 'absolute', top: 10, left: 10,
    backgroundColor: 'rgba(39,63,79,0.75)', borderRadius: 20,
    paddingHorizontal: 10, paddingVertical: 4,
  },
  popularityText: { color: COLORS.white, fontSize: 11, fontWeight: '700' },
  saveButton: {
    position: 'absolute', top: 8, right: 10,
    backgroundColor: 'rgba(39,63,79,0.5)', width: 34, height: 34,
    borderRadius: 17, alignItems: 'center', justifyContent: 'center',
  },
  saveButtonActive: { backgroundColor: COLORS.white },

  cardBody:     { padding: 14 },
  categoryTag:  { alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 3, borderRadius: 20, marginBottom: 6 },
  categoryTagText: { fontSize: 10, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.5 },
  placeName:    { fontSize: 17, fontWeight: '800', color: COLORS.dark, marginBottom: 3, letterSpacing: -0.3 },
  placeCity:    { fontSize: 12, color: COLORS.gray, marginBottom: 4 },
  stars:        { fontSize: 13, color: '#F59E0B', marginBottom: 6 },
  ratingText:   { color: COLORS.gray, fontSize: 12 },
  placeDesc:    { fontSize: 12, color: COLORS.gray, lineHeight: 18, marginBottom: 8 },
  tagsRow:      { marginBottom: 10 },
  tag:          { backgroundColor: '#FFE8DE', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20, marginRight: 6 },
  tagText:      { fontSize: 10, color: COLORS.primary, fontWeight: '600' },
  cardActions:  { flexDirection: 'row', gap: 10, marginTop: 4 },
  actionBtnOutline: { flex: 1, paddingVertical: 10, borderRadius: 12, borderWidth: 1.5, borderColor: COLORS.primary, alignItems: 'center' },
  actionBtnOutlineText: { color: COLORS.primary, fontSize: 13, fontWeight: '700' },
  actionBtnFill:     { flex: 1, paddingVertical: 10, borderRadius: 12, backgroundColor: COLORS.primary, alignItems: 'center' },
  actionBtnFillText: { color: COLORS.white, fontSize: 13, fontWeight: '700' },

  // Empty
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingTop: 80, gap: 8 },
  emptyEmoji:     { fontSize: 48 },
  emptyTitle:     { fontSize: 16, fontWeight: '700', color: COLORS.dark },
  emptySubtitle:  { fontSize: 13, color: COLORS.gray, textAlign: 'center' },
});

export default HomeScreen;