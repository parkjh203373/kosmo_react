import React, { useState } from 'react';
import Card from '../components/common/Card';
import Modal from '../components/common/Modal';
import { Sparkles, ShieldAlert } from 'lucide-react';
import './Products.css';

const PRODUCTS_DATA = [
  {
    id: 1,
    title: "탕종 밀크 식빵",
    category: "signature",
    description: "국산 1A등급 원유와 프랑스 고메버터로 반죽하여 하루 종일 촉촉하고 부드러운 시그니처 식빵",
    price: 6500,
    image: "/images/milk_bread.png",
    tag: "Best",
    ingredients: "유기농 강력분(미국산), 우유(국산), 고메버터(프랑스산), 탕종(밀가루, 물), 천연효모",
    calories: "285 kcal (100g 당)",
    allergy: "밀, 우유 함유",
    howToEat: "구워서 버터를 살짝 바르거나, 잼 없이 그냥 뜯어 드셔도 탕종 특유의 쫄깃한 식감과 우유 풍미를 느끼실 수 있습니다."
  },
  {
    id: 2,
    title: "지리산 천연꿀 식빵",
    category: "signature",
    description: "지리산 아카시아 천연 벌집 꿀을 반죽에 넣어 은은한 단맛과 향긋한 풍미가 가득한 식빵",
    price: 7500,
    image: "/images/honey_bread.png",
    tag: "Signature",
    ingredients: "유기농 강력분(미국산), 아카시아꿀(국산 지리산), 고메버터(프랑스산), 천연효모",
    calories: "298 kcal (100g 당)",
    allergy: "밀, 우유 함유",
    howToEat: "토스터에 살짝 구우면 꿀 향이 배가됩니다. 시원한 밀크티 또는 아메리카노와 매우 잘 어울립니다."
  },
  {
    id: 3,
    title: "공주 알밤 식빵",
    category: "signature",
    description: "달콤하고 고소한 충남 공주 알밤을 아낌없이 가득 채워 묵직하고 든든한 영양 만점 식빵",
    price: 7800,
    image: "/images/chestnut_bread.png",
    tag: "New",
    ingredients: "유기농 강력분(미국산), 알밤(국산 공주), 통팥앙금, 천연효모, 아몬드 슬라이스",
    calories: "320 kcal (100g 당)",
    allergy: "밀, 우유, 아몬드, 밤 함유",
    howToEat: "두껍게 썰어 전자레인지에 20초 정도 데워 드시면 밤의 달콤함이 극대화되어 더욱 맛있습니다."
  },
  {
    id: 4,
    title: "프랑스 브리오슈 식빵",
    category: "signature",
    description: "달걀노른자와 최고급 고메버터를 풍부하게 넣어 케이크처럼 고소하고 리치한 황금빛 데일리 식빵",
    price: 7200,
    image: "/images/brioche_bread.png",
    tag: "Best",
    ingredients: "유기농 강력분(미국산), 달걀노른자(국산 무항생제), 프랑스 버터, 천연효모",
    calories: "345 kcal (100g 당)",
    allergy: "밀, 우유, 달걀 함유",
    howToEat: "프렌치 토스트용으로 최적의 식빵입니다. 달걀물에 적셔 메이플 시럽을 곁들여보세요."
  },
  {
    id: 5,
    title: "미니 올리브 바질 식빵",
    category: "mini",
    description: "그린&블랙 올리브와 은은한 향의 생바질 페스토를 넣어 지중해 풍미를 가득 담은 미니 식빵",
    price: 4800,
    image: "/images/milk_bread.png",
    tag: "",
    ingredients: "유기농 강력분(미국산), 블랙올리브(스페인산), 그린올리브(스페인산), 바질페스토, 롤치즈",
    calories: "270 kcal (100g 당)",
    allergy: "밀, 우유, 대두 함유",
    howToEat: "따뜻하게 데운 후 올리브유와 발사믹 식초에 찍어 드시면 식사 대용으로 아주 훌륭합니다."
  },
  {
    id: 6,
    title: "미니 호두 초코칩 식빵",
    category: "mini",
    description: "벨기에산 다크 초콜릿의 달콤함과 캘리포니아산 호두의 고소함이 조화로운 디저트 미니 식빵",
    price: 4800,
    image: "/images/brioche_bread.png",
    tag: "New",
    ingredients: "유기농 강력분, 다크초코칩(벨기에산), 호두(미국산), 코코아파우더, 천연효모",
    calories: "335 kcal (100g 당)",
    allergy: "밀, 우유, 호두, 대두 함유",
    howToEat: "반으로 갈라 에어프라이어에 3분 돌려 드시면 초코가 촉촉하게 녹아내려 달콤하게 즐길 수 있습니다."
  },
  {
    id: 7,
    title: "미니 블루베리 마블 식빵",
    category: "mini",
    description: "유기농 블루베리를 직접 졸여 만든 수제 잼을 마블링하여 새콤달콤함을 더한 미니 식빵",
    price: 4500,
    image: "/images/honey_bread.png",
    tag: "",
    ingredients: "유기농 강력분, 블루베리퓨레(캐나다산 유기농), 고메버터, 천연효모",
    calories: "290 kcal (100g 당)",
    allergy: "밀, 우유 함유",
    howToEat: "크림치즈를 듬뿍 발라 따뜻한 차와 함께 디저트로 즐기시는 것을 추천합니다."
  },
  {
    id: 8,
    title: "더블 라즈베리 수제 잼",
    category: "spread",
    description: "라즈베리와 블랙베리를 황금 비율로 혼합하여 과육이 알알이 씹히는 고급 수제 잼 (250g)",
    price: 8500,
    image: "/images/jam_spread.png",
    tag: "Best",
    ingredients: "라즈베리(칠레산), 블랙베리(칠레산), 유기농 비정제 사탕수수당, 레몬즙",
    calories: "180 kcal (100g 당)",
    allergy: "해당 없음",
    howToEat: "밀크 식빵이나 플레인 스콘에 듬뿍 얹어 풍부한 베리의 신선한 과육을 즐겨보세요."
  },
  {
    id: 9,
    title: "얼그레이 밀크 스프레드",
    category: "spread",
    description: "유기농 밀크에 홍차 잎(트와이닝 얼그레이)을 오랜 시간 서서히 졸여 만든 깊은 향의 스프레드 (150g)",
    price: 9000,
    image: "/images/jam_spread.png",
    tag: "Signature",
    ingredients: "우유(국산 1A), 동물성 생크림(국산), 얼그레이 홍차잎(영국산), 유기농 설탕",
    calories: "220 kcal (100g 당)",
    allergy: "우유 함유",
    howToEat: "살짝 구운 브리오슈 식빵에 얇게 펴 바르면 고급스러운 애프터눈 티타임이 펼쳐집니다."
  }
];

function Products() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState(null);

  const filteredProducts = activeCategory === 'all'
    ? PRODUCTS_DATA
    : PRODUCTS_DATA.filter(product => product.category === activeCategory);

  const categories = [
    { id: 'all', label: '전체 상품' },
    { id: 'signature', label: '시그니처 식빵' },
    { id: 'mini', label: '미니 토핑 식빵' },
    { id: 'spread', label: '수제 잼 & 스프레드' }
  ];

  return (
    <div className="products-page container page-fade-in">
      <div className="products-header">
        <h1 className="page-title">PRODUCT INTRODUCTION</h1>
        <p className="page-subtitle">팡드미의 고집과 정성으로 매일 아침 구워내는 건강한 베이커리 라인업을 소개합니다.</p>
      </div>

      <div className="category-tabs">
        {categories.map(category => (
          <button
            key={category.id}
            className={`tab-btn ${activeCategory === category.id ? 'active' : ''}`}
            onClick={() => setActiveCategory(category.id)}
          >
            {category.label}
          </button>
        ))}
      </div>

      <div className="products-grid">
        {filteredProducts.map(product => (
          <div key={product.id} className="grid-item">
            <Card
              image={product.image}
              title={product.title}
              description={product.description}
              price={product.price}
              tag={product.tag}
              onClick={() => setSelectedProduct(product)}
            />
          </div>
        ))}
      </div>

      <Modal
        isOpen={selectedProduct !== null}
        onClose={() => setSelectedProduct(null)}
        title={selectedProduct?.title}
      >
        {selectedProduct && (
          <div className="product-detail-content">
            <div className="detail-img-container">
              <img src={selectedProduct.image} alt={selectedProduct.title} className="detail-modal-img" />
              {selectedProduct.tag && (
                <span className={`detail-tag tag-${selectedProduct.tag.toLowerCase()}`}>{selectedProduct.tag}</span>
              )}
            </div>
            
            <div className="detail-info-section">
              <p className="detail-description">{selectedProduct.description}</p>
              
              <div className="detail-price-row">
                <span className="price-label">판매 가격</span>
                <span className="price-value">{selectedProduct.price.toLocaleString()}원</span>
              </div>

              <div className="detail-specs">
                <div className="spec-item">
                  <span className="spec-label">원재료명</span>
                  <p className="spec-text">{selectedProduct.ingredients}</p>
                </div>
                
                <div className="spec-grid-row">
                  <div className="spec-item">
                    <span className="spec-label">열량(칼로리)</span>
                    <p className="spec-text">{selectedProduct.calories}</p>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">알레르기 정보</span>
                    <p className="spec-text alert-text">
                      <ShieldAlert size={14} className="inline-icon" /> {selectedProduct.allergy}
                    </p>
                  </div>
                </div>

                <div className="spec-item">
                  <span className="spec-label">맛있게 즐기는 법 & 보관 팁</span>
                  <p className="spec-text-tip">{selectedProduct.howToEat}</p>
                </div>
              </div>

              <div className="modal-footer-tip">
                <Sparkles size={14} className="inline-icon gold" /> 
                <span>실온 보관 시 2일 이내 섭취 권장 (남은 식빵은 밀봉하여 냉동 보관하세요)</span>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

export default Products;
