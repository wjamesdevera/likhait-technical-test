class AddEmojiToCategory < ActiveRecord::Migration[7.2]
  def up
    add_column :categories, :emoji, :string, limit: 10 unless column_exists?(:categories, :emoji)
  end

  def down
    remove_column :categories, :emoji if column_exists?(:categories, :emoji)
  end
end