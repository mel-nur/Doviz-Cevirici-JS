# 💱 Döviz Kuru Çevirici

Gerçek zamanlı döviz kurlarıyla anlık para birimi dönüşümü yapan, sade ve modern arayüzlü bir web uygulaması.

---

## 🚀 Özellikler

* 150+ para birimi desteği
* Anlık kur verisi (ExchangeRate API)
* Responsive arayüz

---

## 📁 Dosya Yapısı

```
proje/
├── index.html  
├── style.css  
└── script.js    
```

---

## 🔧 Kurulum

Herhangi bir kurulum gerekmez. Dosyaları indirip `index.html` dosyasını tarayıcıda aç.

```bash
git clone https://github.com/kullanici-adi/doviz-cevirici.git
cd doviz-cevirici
# index.html dosyasını tarayıcıda aç
```

---

## 🧠 Algoritma Mantığı

Tüm kurlar USD bazlıdır. İki adımlı dönüşüm:

```
1. Kaynak → USD:   miktar / kurlar[kaynak]
2. USD → Hedef:    usdDeger * kurlar[hedef]
```

Bu sayede N para birimi için N² değil sadece N kur yeterli olur.

---

## 🌐 Kullanılan API

**ExchangeRate API** — Ücretsiz, kayıt gerektirmez.

```
GET https://api.exchangerate-api.com/v4/latest/USD
```

Dönen veri:

```json
{
  "base": "USD",
  "rates": {
    "TRY": 38.5,
    "EUR": 0.92,
    "GBP": 0.79
  }
}
```

---

## 🛠️ Kullanılan Teknolojiler

| Teknoloji        |
| ---------------- |
| HTML5            |
| CSS3             |
| Bootstrap 5      |
| JavaScript       |
| ExchangeRate API |

---

## 📖 Öğrenilen Konular

Bu proje şu konuları kapsamaktadır:

* `fetch` ve `async/await` ile API çağrısı
* `try/catch` ile hata yönetimi
* `Object.keys()` ve `forEach` ile dinamik DOM oluşturma
* `parseFloat`, `isNaN`, `toFixed` ile sayı işlemleri
* `addEventListener` ile olay yönetimi
* `cloneNode` ile DOM elementi kopyalama

---
