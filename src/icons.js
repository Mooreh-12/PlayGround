import {
  createIcons, Sword, Swords, Shield, ShieldCheck, ShieldPlus, ShieldAlert, WandSparkles, BowArrow, Flame, Sparkles, HeartPulse,
  Brain, Dumbbell, Feather, Tornado, ChevronsRight, Zap, Orbit, Crosshair, Skull, CloudLightning, FlameKindling, FlaskConical,
  FlaskRound, Leaf, Layers, Bone, Ear, Gem, Droplet, Droplets, Footprints, Fish, Shirt, Star, Crown, Coins, Map, MapPin,
  ScrollText, BookOpen, Backpack, Users, Settings, Volume2, VolumeX, Volume1, LogOut, Menu, X, ChevronDown, ChevronRight,
  ChevronLeft, Check, Lock, Clock, Compass, Target, Heart, TrendingUp, Trophy, Pickaxe, Hammer, Anvil, Store, Castle, TreePine,
  Waves, Anchor, FishingHook, FishingRod, Ghost, PawPrint, CircleDollarSign, Gift, Send, MessageSquare, Megaphone, Wrench, Eye,
  EyeOff, Ban, UserX, UserCheck, UserCog, Server, Activity, Cpu, Gauge, Timer, Play, Pause, Sun, Sunrise, Sunset, Moon, MoonStar,
  CloudFog, CloudRain, CloudSun, Wind, Snowflake, ArrowUp, ArrowDown, ArrowLeft, ArrowRight, MousePointerClick, Keyboard, Info,
  CircleAlert, CircleCheck, CircleX, TriangleAlert, Search, Filter, SlidersHorizontal, RotateCcw, Download, Trash2, Unlock, Radio,
  Wifi, WifiOff, Sparkle, CircleDot, Square, Maximize, Minimize, Hand, Move, Medal, Milestone, ListChecks, Package, Gavel,
  Stethoscope, Scroll, Axe, Bell, CircleHelp, CirclePlus, CircleMinus, Minus, Plus, UserRound, Smartphone,
} from 'lucide';

const ICONS = {
  Sword, Swords, Shield, ShieldCheck, ShieldPlus, ShieldAlert, WandSparkles, BowArrow, Flame, Sparkles, HeartPulse, Brain,
  Dumbbell, Feather, Tornado, ChevronsRight, Zap, Orbit, Crosshair, Skull, CloudLightning, FlameKindling, FlaskConical, FlaskRound,
  Leaf, Layers, Bone, Ear, Gem, Droplet, Droplets, Footprints, Fish, Shirt, Star, Crown, Coins, Map, MapPin, ScrollText, BookOpen,
  Backpack, Users, Settings, Volume2, VolumeX, Volume1, LogOut, Menu, X, ChevronDown, ChevronRight, ChevronLeft, Check, Lock,
  Clock, Compass, Target, Heart, TrendingUp, Trophy, Pickaxe, Hammer, Anvil, Store, Castle, TreePine, Waves, Anchor, FishingHook,
  FishingRod, Ghost, PawPrint, CircleDollarSign, Gift, Send, MessageSquare, Megaphone, Wrench, Eye, EyeOff, Ban, UserX, UserCheck,
  UserCog, Server, Activity, Cpu, Gauge, Timer, Play, Pause, Sun, Sunrise, Sunset, Moon, MoonStar, CloudFog, CloudRain, CloudSun,
  Wind, Snowflake, ArrowUp, ArrowDown, ArrowLeft, ArrowRight, MousePointerClick, Keyboard, Info, CircleAlert, CircleCheck, CircleX,
  TriangleAlert, Search, Filter, SlidersHorizontal, RotateCcw, Download, Trash2, Unlock, Radio, Wifi, WifiOff, Sparkle, CircleDot,
  Square, Maximize, Minimize, Hand, Move, Medal, Milestone, ListChecks, Package, Gavel, Stethoscope, Scroll, Axe, Bell, CircleHelp,
  CirclePlus, CircleMinus, Minus, Plus, UserRound, Smartphone,
};

export function refreshIcons(root = document) {
  try {
    createIcons({ icons: ICONS, root, attrs: { 'stroke-width': 1.9 } });
  } catch (err) {
    console.warn('refreshIcons failed', err);
  }
}

export function iconSvg(name, cls = '') {
  // Zwraca tymczasowy element do podmiany przez refreshIcons.
  return `<i data-lucide="${name}"${cls ? ` class="${cls}"` : ''}></i>`;
}

export function iconNames() {
  return Object.keys(ICONS);
}
