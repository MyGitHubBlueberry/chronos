export const toCachedPreferences = (viewModel) =>
  viewModel
    ? {
        color: viewModel.preferenceColor,
        is_favorited: viewModel.isFavorited,
        is_hidden: viewModel.isHidden,
        is_muted: viewModel.isMuted,
      }
    : undefined
