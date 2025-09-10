/**
 * 汎用的なユーザーアバターコンポーネント
 */

import React from 'react';
import { User } from 'lucide-react';
import type { User as SupabaseUser } from '@supabase/supabase-js';

interface UserAvatarProps {
  user: SupabaseUser | null;
  displayName?: string;
  avatarUrl?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showName?: boolean;
  className?: string;
  onClick?: () => void;
}

const sizeClasses = {
  sm: {
    avatar: 'w-6 h-6',
    icon: 'w-3 h-3',
    text: 'text-xs',
    gap: 'gap-1'
  },
  md: {
    avatar: 'w-8 h-8',
    icon: 'w-4 h-4',
    text: 'text-sm',
    gap: 'gap-2'
  },
  lg: {
    avatar: 'w-10 h-10',
    icon: 'w-5 h-5',
    text: 'text-base',
    gap: 'gap-2'
  },
  xl: {
    avatar: 'w-12 h-12',
    icon: 'w-6 h-6',
    text: 'text-lg',
    gap: 'gap-3'
  }
};

export const UserAvatar: React.FC<UserAvatarProps> = ({
  user,
  displayName,
  avatarUrl,
  size = 'md',
  showName = false,
  className = '',
  onClick
}) => {
  const sizeConfig = sizeClasses[size];
  
  // 表示名の決定（優先順位: props > user metadata > email）
  const finalDisplayName = displayName || 
    user?.user_metadata?.display_name || 
    user?.user_metadata?.full_name || 
    user?.email?.split('@')[0] || 
    'ユーザー';

  // アバターURLの決定
  const finalAvatarUrl = avatarUrl || user?.user_metadata?.avatar_url;
  
  console.log('UserAvatar props:', {
    user,
    displayName,
    avatarUrl,
    finalAvatarUrl,
    userMetadata: user?.user_metadata
  });

  const avatarElement = (
    <div className={`${sizeConfig.avatar} rounded-full overflow-hidden flex items-center justify-center ${onClick ? 'cursor-pointer hover:scale-105 transition-transform' : ''} ${className}`}>
      {finalAvatarUrl ? (
        <>
          <img
            src={finalAvatarUrl}
            alt={finalDisplayName}
            className="w-full h-full object-cover"
            onError={(e) => {
              // 画像読み込みエラー時はアイコンのみ表示
              e.currentTarget.style.display = 'none';
              e.currentTarget.nextElementSibling?.classList.remove('hidden');
            }}
          />
          <User className={`${sizeConfig.icon} text-gray-400 hidden`} />
        </>
      ) : (
        <User className={`${sizeConfig.icon} text-gray-400`} />
      )}
    </div>
  );

  if (showName) {
    return (
      <div 
        className={`flex items-center ${sizeConfig.gap} ${onClick ? 'cursor-pointer' : ''}`}
        onClick={onClick}
      >
        {avatarElement}
        <span className={`${sizeConfig.text} text-white font-medium`}>
          {finalDisplayName}
        </span>
      </div>
    );
  }

  return onClick ? (
    <button onClick={onClick} className="focus:outline-none focus:ring-2 focus:ring-purple-500/50 rounded-full">
      {avatarElement}
    </button>
  ) : avatarElement;
};
