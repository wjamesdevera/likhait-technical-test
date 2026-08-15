class Category < ApplicationRecord
  has_many :expenses, dependent: :destroy

  validates :name, presence: true
  validates :emoji, presence: true, length: { maximum: 2 }
end
