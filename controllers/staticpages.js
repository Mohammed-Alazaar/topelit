const path = require('path');
const Product = require('../models/product');
const express = require('express');
const User = require('../models/user');

const Slideshow = require('../models/slideshow'); // ✅ Make sure this is imported at the top
const axios = require('axios'); // ✅ Import axios for HTTP requests

const allanguages = ['EN', 'TR'];




const seoData = require('../util/seoData'); // adjust path based on your folder


exports.getTearmCondition = (req, res, next) => {
    const lang = req.params.lang?.toUpperCase() || 'EN';

    const content = {
        EN: {
            pageTitle: 'General Terms and Conditions of Sale',
            metaDescription: 'Read the full Terms and Conditions of NanoDrag including legal definitions, pricing, warranties, and liability terms.',
            heroTitle: 'General Terms and Conditions of Sale',
            sections: [
                {
                    "title": "Definitions",
                    "body": "<strong>Nanodrag</strong> means Nanodrag technology GmbH the company supplying the goods or services, or a subsidiary.<br><strong>Customer</strong> means the individual, company or other party with whom the seller contracts.<br><strong>Contract</strong> means the contract order for the purchase of goods or services."
                },
                {
                    "title": "1. General",
                    "body": "1.1 Any delivery of goods and services by Nanodrag as the seller to the customer ('Customer') shall be subject to the Terms and Conditions set forth herein to the extent no other agreements have been explicitly made. The Customer’s general terms and conditions that are inconsistent with the Terms and Conditions set forth herein shall only be applicable to the extent Nanodrag has explicit approved in writing.<br>1.2 Any claims held against Nanodrag may not be assigned to third parties. Section 354a of the German Commercial Code (HGB) shall remain unaffected.<br>1.3 The sale, resale and the disposal of goods and services including any associated technology or documentation may be governed by German, EU, US export control regulations as well as by the export control regulations of further countries. Any resale of goods to embargoed countries or to denied persons or persons that use or may use the goods for military purposes, ABC weapons or nuclear technology is subject to an official license. Customer declares with his order the conformity with such statutes and regulations and that the goods will not directly or indirectly delivered into countries that prohibit or restrict the import of such goods. Customer declares to have obtained all licenses required for export and import."
                },
                {
                    "title": "2. Information, Consultancy",
                    "body": "Information and consultancy in relation to Nanodrag’ goods and services is provided as deemed appropriate from existing experience. Any values quoted as part thereof, especially performance data, represent average values which have been determined through experiments under standard laboratory conditions. Nanodrag cannot assume any commitment for its products to precisely meet the quoted values and areas of application. Section 10 of these Terms and Conditions governs any issues of liability."
                },
                {
                    "title": "3. Prices",
                    "body": "3.1 The prices quoted in the order confirmation of Nanodrag shall solely apply. Additional services will be invoiced separately.<br>3.2 All prices are quoted as net prices and do not include value added tax, which is to be paid additionally by the Customer in the amount specified by applicable law.<br>3.3 Unless otherwise expressly agreed, the prices are quoted ex works of the Nanodrag company using these Terms and Conditions. The Customer shall bear all additional freight costs, packing costs in excess of standard packing, public fees (including withholding taxes) and duties."
                },
                {
                    "title": "4. Delivery",
                    "body": "4.1 Unless otherwise expressly agreed, Nanodrag shall deliver ex works (EXW INCOTERMS 2010) of the Nanodrag company using these Terms and Conditions.<br>4.2 Delivery periods shall only be binding if expressly agreed in writing. Delivery periods shall begin on the date of the order confirmation by Nanodrag, however, in no case prior to settlement of all details relating to an order including the furnishing of any required official certificates. Delivery periods shall be deemed to be met on timely notification of readiness to ship if the goods cannot be dispatched in time through no fault of Nanodrag.<br>4.3 With respect to delivery periods and dates, which are not expressly defined as fixed in the order confirmation, the Customer may – two weeks after expiry of such a delivery period or date – set an adequate grace period for delivery. Nanodrag may only be deemed to be in default after expiry of such a grace period.<br>4.4 Without prejudicing Nanodrag’ rights from Customer’s default, delivery periods and dates shall be deemed to be extended by the period of time during which the Customer fails to comply with his obligations towards Nanodrag. In case Nanodrag does not comply with its obligations Nanodrag shall only be liable for all types of damages in accordance with section 10 of these Terms and Conditions.<br>4.5 Nanodrag reserves the right to carry out a delivery using its own delivery organization.<br>4.6 Nanodrag may perform partial deliveries and render partial services if such action would not unreasonably affect the Customer.<br>4.7 The Customer may rescind the contract after two unsuccessful grace periods unless the hindrance is merely temporary in nature and a delay would not unreasonably affect the Customer.<br>4.8 Any contractual or statutory right of a Customer to rescind the contract, which the Customer fails to exercise within a reasonable period of time set by Nanodrag, shall be forfeited."
                },
                {
                    "title": "5. Shipment, Passing of Risk",
                    "body": "5.1. Unless otherwise expressly agreed, shipment shall always be carried out at the Customer's risk. The risk shall pass to the Customer as soon as the goods have been handed over to the person executing the shipment.<br>5.2 If a shipment is delayed for reasons to be attributed to the Customer, the risk of accidental deterioration, loss and destruction shall pass to the Customer on notification of Nanodrag’ readiness to ship. Required storage costs after passing of risk shall be borne by the Customer. This shall not affect any other claims.<br>5.3 If the Customer defaults in accepting, Nanodrag shall be entitled to claim refund of any expenditure associated therewith and the risk of accidental deterioration, loss and destruction shall pass to the Customer."
                },
                {
                    "title": "6. Payment",
                    "body": "6.1 Payment shall be made in full within 30 days from the date of the invoice. Payment shall be considered to have been made on the day the payable sum is received by Nanodrag. Bills of exchange and cheques shall not be deemed payment until after they have been honored and will be accepted without any obligation to make timely presentation and timely protest.<br>6.2 Immediately upon default of payment – or from the due date if Customer is a merchant within the meaning of the German Commercial Code (HGB) – Nanodrag reserves the right to claim a higher actual damage.<br>6.3 Customers may only withhold or offset due payments against their own counter-claims if these are uncontested or have been found to be legally binding.<br>6.4 Any of Nanodrag’ receivables shall be immediately payable in the event of a default in payment, a notice given in protest against a bill of exchange or suspension of the Customer's payments, independent of the term of the bills of exchange which may have already been accepted. In any of these aforementioned cases, Nanodrag shall also be able to perform remaining deliveries only against advance payment or provision of security, and, if no such advance payment is made or security provided within a two-week time period, to cancel the contract without fixing another extension term. This shall not affect any further claims."
                },
                {
                    "title": "7. Retention of Title",
                    "body": "7.1 Delivered goods shall fully remain property of Nanodrag (goods sold subject to retention of title) until all receivables, on whatever legal grounds, have been fully paid up.<br>7.2 In case of processing, combining or mixing of goods subject to retention of title with goods of the Customer, Nanodrag shall be entitled to co-ownership of the new property inasmuch as the invoiced value of goods sold with retention of title relates to the value of the other involved goods. Where Nanodrag co-ownership becomes null and void due to processing, combining or mixing with other goods, the Customer immediately assigns to Nanodrag those of his rights of ownership in the new property or compound matter which correspond to the amount of the value of goods subject to retention of title by Nanodrag. Customer shall also be responsible for holding such rights in safe custody on the behalf of Nanodrag and at Customer’s own expense. Any rights to co-ownership created as a result of such processing, combining or mixing shall be subject to section 7.1 of these Terms and Conditions.<br>7.3 The Customer may resell, process, combine or mix with other property, or otherwise integrate goods under retention of title in normal business operations, as long as the Customer is not defaulting. The Customer shall be prohibited from taking any other disposition regarding goods for which Nanodrag retains title. Nanodrag shall be promptly notified about any hypothecation or other seizure of goods under retention of title through a third party. All intervention costs will be charged to the Customer if and to the extent that they cannot be collected from such third party. If the Customer grants his buyer additional time for payment of the sales price, Customer shall reserve title in goods resold with retention of Nanodrag’ title under the same terms which Nanodrag has applied when delivering such goods with retention of title. The Customer shall be prohibited from any other kind of resale.<br>7.4 The Customer shall immediately assign to Nanodrag any receivables resulting from a resale of goods initially sold with retention of Nanodrag’ title. These will be used to substitute the goods under retention of title as collateral of the equivalent amount. The Customer shall only be entitled and authorized to resell such goods if his receivables therefrom accrue to Nanodrag.<br>7.5 If the Customer resells goods under retention of our title together with goods from other suppliers at a certain total price, Customer shall assign to Nanodrag his receivables from such resale in the same amount as stated in the invoice for goods initially sold with retention of title by Nanodrag.<br>7.6 If an assigned receivable is included into a current account, the Customer immediately assigns to Nanodrag that part of the balance which is equivalent to the amount of such receivable, including the final balance from current account operations.<br>7.7 Until Nanodrag gives notice of revocation, the Customer shall be authorized to collect receivables assigned to Nanodrag. Nanodrag shall be entitled to such revocation if the Customer fails to meet his payment obligations under the business relationship with Nanodrag in due course. If the preconditions for exercising a revocation right are fulfilled, the Customer shall promptly notify Nanodrag of any assigned receivables with respective debtors, furnish all data required for collection of such receivables, hand over all related documentation and advise the debtors of such assignment. Nanodrag reserves the right to personally advise the debtors of such assignment.<br>7.8 If the value of the collateral deposited for the benefit of Nanodrag exceeds the amount of secured claims by a total of more than fifty (50) per cent, the Customer shall be entitled to demand that Nanodrag insofar release securities of the choice of Nanodrag.<br>7.9 If Nanodrag claims retention of title, this shall only be understood as rescind of the contract if expressly stated so by Nanodrag in writing. The Customer's right to possess goods under retention of title shall be null and void if he fails to meet his contractual obligations."
                },
                {
                    "title": "8. Warranty",
                    "body": "8.1 The goods claimed to be defective shall be returned to Nanodrag for examination in their original or equivalent packaging. Nanodrag shall remedy defects if the warranty claim is valid and within the warranty period. It is at Nanodrag’ discretion whether Nanodrag remedies the defect by repair or replacement. Nanodrag shall only bear the costs necessary to remedy the defect.<br>8.2 Nanodrag shall be entitled to refuse to remedy defects in accordance with Nanodrag’ statutory rights. Nanodrag may refuse to remedy defects if the Customer has not complied with Nanodrag’ request to return the goods claimed to be defective.<br>8.3 The Customer shall be entitled to rescind the contract or reduce the contract price in accordance with his statutory rights, however, the Customer shall not be entitled to rescind the contract or to reduce the contract price, unless the Customer has previously given Nanodrag twice a reasonable period to remedy the defect which Nanodrag has failed to observe, unless setting of such a period to remedy defects is dispensable. In the event of rescission, Customer shall be liable for any intentional or negligent actions that cause destruction or loss of the goods as well as for failure to derive benefits from the goods.<br>8.4 If Nanodrag maliciously withholds disclosure of a defect or gives a quality warranty in accordance with section 444 of the German Civil Code (a representation by the seller that the goods will have certain qualities at the time the risk passes and acceptance by seller of strict liability in the event that they do not), the Customer’s rights shall be governed exclusively by the statutory provisions.<br>8.5 Any rights of the Customer to receive damages or compensation shall be governed by the provisions in section 10 of these Terms and Conditions.<br>8.6 Specifications of Nanodrag’ goods, especially pictures, drawings, data about weight, measure and capacity contained in offers and brochures are to be considered as average data. Such specifications and data shall in no way constitute a quality warranty but merely a description or labelling of the goods.<br>8.7 Unless limits for variations have expressly been agreed in the order confirmation, such variations shall be admissible that are customary within the trade.<br>8.8 Nanodrag shall not accept any liability for defects in the goods supplied if they are caused by normal wear and tear. The Customer shall have no rights against Nanodrag in respect of defects in goods sold as lower-class or used goods.<br>8.9 Any warranty shall be void if operating or maintenance instructions are not observed, if changes are made to deliveries or services, if parts are replaced or materials used that are not in accordance with the original product specifications by Nanodrag, unless the Customer can show that the defect in question resulted from another cause.<br>8.10 Provided that the Customer is a merchant, the Customer shall be obliged to notify defects to Nanodrag in writing or via fax.<br>8.11 The limitation period for claims for defects shall be 12 months (24 months in case the Customer is a consumer). This shall not apply to Customer’s claims for damages based on damages of body or health caused by a defect for which Nanodrag is responsible or claims for damages based on intentional or grossly negligent conduct by Nanodrag."
                },
                {
                    "title": "9. Limited Liability",
                    "body": "9.1 In case of a breach of contractual obligations, defective deliveries or tortious acts, Nanodrag shall only be obliged to compensate damages or expenses – subject to any other contractual or statutory conditions for liability – if Nanodrag has acted intentionally or with gross negligence or in cases of minor negligence, if such negligence results in the breach of an essential contractual duty (a duty the breach of which puts the fulfilment of the purpose of the contract at risk). However, in case of minor negligence, Nanodrag’ liability shall be limited to typical damages which are foreseeable at the time of the conclusion of the contract.<br>9.2 The liability of Nanodrag for losses caused by late delivery due to minor negligence shall be limited to 5% of the agreed purchase price.<br>9.3 The exclusions and limitations of liability in sections 10.1 – 10.2 shall not apply in cases of a quality warranty in accordance with section 444 of the German Civil Code (see section 9.4), in cases where Nanodrag has maliciously failed to disclose a defect, in case of damages resulting from death, injury to health or physical injury or where the laws on product liability impose overriding liabilities which cannot be excluded.<br>9.4 The limitation period for claims against Nanodrag – based on whatever legal ground – shall be 12 months (24 months in case Customer is a consumer) from the date of delivery to the Customer and in case of tortious claims, 12 months (24 months in case Customer is a consumer) from the date the Customer becomes aware or could have become aware of the grounds giving rise to a claim and the liable person, had the Customer not been grossly negligent. The provisions in this clause shall neither apply in cases of intentional or gross negligent breaches of duty nor shall they apply in cases referred to in section 10.3 of these Terms and Conditions.<br>9.5 If the Customer is an intermediary seller of the goods obtained from Nanodrag and the final purchaser of the goods is a consumer, the limitation period for any action of recourse against Nanodrag by the Customer shall be the period specified by statute."
                },
                {
                    "title": "10. Industrial Property Rights, Copyrights",
                    "body": "10.1 In the event of claims against the Customer because of breach of an industrial property right or a copyright in using deliveries or services supplied by Nanodrag in accordance with the contractually defined manner, Nanodrag shall be responsible to obtain the right for the Customer to continue using such deliveries or services, provided that the Customer gives immediate written notice of such third-party claims and Nanodrag’ rights to take all appropriate defensive and out-of-court actions are reserved. If, despite such actions, it proves impossible to continue using the deliveries or services supplied by Nanodrag under reasonable economic conditions, it shall be understood as agreed that Nanodrag may, at the discretion of Nanodrag, modify or replace the particular delivery or service for removal of a legal deficiency, or take back such delivery or service with refunding of the sales price previously paid to Nanodrag less a certain deduction to account for the age of the delivery or service in question.<br>10.2 The Customer shall have no further claims alleging infringement of industrial property or copyrights provided Nanodrag has neither violated essential contractual duties nor intentionally or grossly negligently breached contractual duties. Nanodrag shall have no obligations in accordance with section 10.1 in case breaches of rights are caused by exploiting the deliveries or services supplied by Nanodrag in any other manner than contractually defined or by operating these together with any other than Nanodrag deliveries or services."
                },
                {
                    "title": "11. Confidentiality",
                    "body": "11.1 Unless otherwise expressly stipulated in writing, no information provided to Nanodrag in connection with orders shall be regarded as confidential, unless their confidential nature is obvious.<br>11.2 Nanodrag points out that personal data in relation to the contractual relationship may be stored by Nanodrag and may be transferred to companies associated with Nanodrag in the Nanodrag Group."
                }
            ]
        },
        TR: {
            pageTitle: 'Genel Satış Koşulları',
            metaDescription: 'NanoDrag\'ın tam Genel İşletme Koşullarını yasal tanımlar, fiyatlandırma, garantiler ve sorumluluk beyanları ile okuyun.',
            heroTitle: 'Genel Satış Koşulları',
            sections: [
                {
                    "title": "Terimler",
                    "body": "<strong>Nanodrag</strong>, mal veya hizmetleri tedarik eden şirket olan Nanodrag Technology GmbH veya bağlı kuruluşunu ifade eder.<br><strong>Müşteri</strong>, satıcı ile sözleşme yapan gerçek veya tüzel kişi ya da diğer tarafı ifade eder.<br><strong>Sözleşme</strong>, mal veya hizmet satın almak için yapılan sözleşmeli siparişi ifade eder."
                },
                {
                    "title": "1. Genel Hükümler",
                    "body": "1.1 Nanodrag tarafından satıcı olarak müşteriye yapılan her türlü mal ve hizmet teslimatı, aksi açıkça kararlaştırılmadıkça, aşağıdaki Genel İşletme Koşullarına tabidir. Müşterinin bu koşullardan farklı olan genel işletme koşulları, ancak Nanodrag'ın yazılı onayıyla geçerlilik kazanır.<br>1.2 Nanodrag karşıtı talepler üçüncü kişilere devredilemez. HGB madde 354a bundan etkilenmez.<br>1.3 Mal ve hizmetlerin satışı, yeniden satışı ve bertarafı, ilgili Alman, AB ve ABD ihracat kontrol yasalarına ve diğer ülkelerin yasalarına tabi olabilir. Ambargo uygulanan ülkelere veya yasaklı kişilere veya malları askeri amaçlar, NBC silahları veya nükleer teknoloji için kullanan ya da kullanabilecek kişilere yeniden satış, resmi izne tabidir. Müşteri, bu tür yasa ve düzenlemelere uyacağını ve malların ithalatını yasaklayan veya kısıtlayan ülkelere doğrudan veya dolaylı olarak teslim edilmeyeceğini siparişle beyan eder. Müşteri, ihracat ve ithalat için gerekli tüm izinleri aldığını beyan eder."
                },
                {
                    "title": "2. Bilgi ve Danışmanlık",
                    "body": "Nanodrag'ın mal ve hizmetlerine ilişkin bilgi ve danışmanlık, en iyi bilgi ve mevcut deneyimlere dayanarak yapılır. Özellikle performans verileri olmak üzere belirtilen tüm değerler, standart laboratuvar koşullarında belirlenen ortalama değerlerdir. Nanodrag, ürünlerin belirtilen değerlere veya uygulama alanlarına tam olarak uymasını taahhüt etmez. Sorumluluk konuları bu koşulların 10. bölümünde düzenlenmiştir."
                },
                {
                    "title": "3. Fiyatlar",
                    "body": "3.1 Yalnızca Nanodrag'ın sipariş onayında belirtilen fiyatlar geçerlidir. Ek hizmetler ayrı olarak faturalandırılır.<br>3.2 Tüm fiyatlar net fiyatlardır ve yasal KDV'yi içermez; bu, müşterinin yasal oranlarda ayrıca ödemesi gereken bir tutardır.<br>3.3 Aksi açıkça kararlaştırılmadıkça, fiyatlar, bu koşulları kullanan Nanodrag şirketinin fabrikasından (EXW INCOTERMS 2010) geçerlidir. Müşteri, standart ambalajın ötesindeki tüm ek nakliye, ambalaj, kamu vergileri (kaynak vergisi dahil) ve gümrük masraflarını karşılar."
                },
                {
                    "title": "4. Teslimat",
                    "body": "4.1 Aksi açıkça kararlaştırılmadıkça, Nanodrag, bu koşulları kullanan Nanodrag şirketinin fabrikasından (EXW INCOTERMS 2010) teslimat yapar.<br>4.2 Teslimat süreleri, ancak yazılı olarak açıkça kararlaştırıldığında bağlayıcıdır. Süreler, Nanodrag'ın sipariş onayı tarihinden itibaren başlar, ancak siparişle ilgili tüm ayrıntıların, gerekli resmi izinlerin sunulması dahil, açıklığa kavuşturulmasından önce asla başlamaz. Teslimat süresi, malların zamanında gönderilememesi durumunda bile, nakliye hazır olduğunda yerine getirilmiş sayılır.<br>4.3 Açıkça sabitlenmiş teslimat süreleri hariç, müşteri, teslimat süresinin sona ermesinden iki hafta sonra Nanodrag'a makul bir ek süre vermelidir. Nanodrag'ın gecikmesi, bu ek sürenin sona ermesinden sonra gerçekleşir.<br>4.4 Müşterinin Nanodrag'a karşı yükümlülüklerini yerine getirmemesi durumunda, Nanodrag'ın hakları saklı kalmak kaydıyla, teslimat süreleri ve tarihleri, müşterinin yükümlülüklerini yerine getirmediği süre kadar uzar. Nanodrag'ın gecikmesi durumunda şirket yalnızca bu koşulların 10. bölümünde belirtilen kapsamda sorumludur.<br>4.5 Nanodrag, teslimatları kendi teslimat servisiyle gerçekleştirme hakkını saklı tutar.<br>4.6 Kısmi teslimatlar ve kısmi hizmetler, müşteri için makul olduğu sürece kabul edilebilir.<br>4.7 Müşteri, iki başarısız ek süreden sonra sözleşmeden çekilebilir; aksi takdirde sözleşmeden çekilme hakkı yoktur veya gecikme müşteri için makul değilse geçiciyse.<br>4.8 Müşterinin sözleşmeye veya yasal geri çekilme hakları, Nanodrag tarafından belirlenen makul bir süre içinde kullanılmadığı takdirde geçersiz olur."
                },
                {
                    "title": "5. Nakliye, Riskin Geçişi",
                    "body": "5.1 Aksi açıkça kararlaştırılmadıkça, nakliye her zaman müşterinin riski altındadır. Risk, malların nakliye için görevlendirilen kişiye teslim edilmesiyle müşteriye geçer.<br>5.2 Müşterinin neden olduğu gecikmeler nedeniyle nakliye gecikirse, malların tesadüfi kaybı, hasarı veya bozulması riski, nakliye hazır olduğunun bildirilmesiyle müşteriye geçer. Risk geçtikten sonra ortaya çıkan depolama maliyetleri müşteriye aittir. Diğer talepler saklıdır.<br>5.3 Müşteri kabul etmeme durumuna düşerse, Nanodrag, gecikmeden kaynaklanan masrafların tazminini talep etme hakkına sahiptir. Bu durumda da, tesadüfi kayıp, hasar veya bozulma riski müşteriye geçer."
                },
                {
                    "title": "6. Ödeme",
                    "body": "6.1 Ödeme, fatura tarihinden itibaren 30 gün içinde tam olarak yapılmalıdır. Ödeme, Nanodrag'a vadesi gelmiş tutarın ulaşmasıyla gerçekleşmiş sayılır. Poliçeler ve çekler, ancak tahsil edildikten sonra ödeme olarak kabul edilir ve zamanında sunulma ve protesto kabulü yükümlülüğü olmaksızın kabul edilir.<br>6.2 Ödeme gecikmesi durumunda – veya müşteri HGB anlamında bir tüccar ise vade tarihinde – Nanodrag, daha yüksek gerçek gecikme zararını talep etme hakkına sahiptir.<br>6.3 Müşteri, yalnızca tartışmasız veya kesinleşmiş karşı taleplerle ödemeleri mahsup edebilir veya alıkoyabilir.<br>6.4 Müşterinin ödeme gecikmesi, bir poliçe protestosu bulunması veya müşterinin ödemelerini durdurması durumunda, Nanodrag'ın tüm talepleri derhal vadesi gelir, kabul edilmiş poliçelerin süresine bakılmaksızın. Bu durumlarda, Nanodrag, bekleyen teslimatları yalnızca ön ödeme veya güvence karşılığında yapma hakkına sahiptir. Bu iki hafta içinde yapılmazsa, Nanodrag sözleşmeden çekilebilir. Diğer talepler saklıdır."
                },
                {
                    "title": "7. Mülkiyetin Korunması",
                    "body": "7.1 Teslim edilen mallar, iş ilişkilerinden kaynaklanan tüm talepler tam olarak ödenene kadar Nanodrag'ın mülkiyetinde kalır.<br>7.2 Müşteri, mülkiyetin korunması altındaki malları, müşteriye ait diğer mallarla işleme, bağlama veya karıştırma yoluyla kullanırsa, Nanodrag, yeni nesne üzerinde mülkiyet hakkının bir kısmına sahip olur; bu, mülkiyetin korunması altındaki malın fatura değeri ile kullanılan diğer malların değeri arasındaki orana göre belirlenir. İşleme, bağlama veya karıştırma yoluyla müşteriye ait olmayan mallar nedeniyle mülkiyet hakkı sona ererse, müşteri, Nanodrag'a işleme, bağlama veya karıştırma yoluyla yeni nesne üzerinde sahip olduğu mülkiyet haklarını, mülkiyetin korunması altındaki malın fatura değerine kadar şimdiden devreder ve bunları Nanodrag için ücretsiz olarak saklar.<br>7.3 Müşteri, gecikmede olmadığı sürece, mülkiyetin korunması altındaki malları normal iş akışında yeniden satabilir, işleyebilir veya karıştırabilir. Mallar üzerinde başka tasarruflar yasaktır. Rehinler veya teminat devri yasaktır. Müşteri, üçüncü kişilerin mülkiyetin korunması altındaki mallara yönelik zorla icra işlemleri hakkında Nanodrag'ı derhal yazılı olarak bilgilendirmelidir. Müşteri, bu tür müdahalelerin kaldırılması ve malın geri alınması için yapılan tüm masrafları, üçüncü kişiler tarafından tazmin edilmedikçe karşılar.<br>7.4 Müşteri, mülkiyetin korunması altındaki malların yeniden satışından kaynaklanan tüm talepleri, mülkiyetin korunması altındaki malın fatura değerine kadar Nanodrag'a şimdiden devreder. Bu devir, mülkiyetin korunması altındaki mallarla aynı kapsamda teminat sağlar.<br>7.5 Müşteri, mülkiyetin korunması altındaki malları, Nanodrag'a ait olmayan diğer mallarla birlikte toplam bir fiyat üzerinden satarsa, müşteri, yeniden satıştan kaynaklanan talebini, mülkiyetin korunması altındaki malın payı oranında Nanodrag'a şimdiden devreder.<br>7.6 Devredilen talep bir cari hesaba dahil edilirse, müşteri, cari hesap ilişkisinden kaynaklanan talebini, orijinal olarak devredilen talep tutarına eşit olan miktarda Nanodrag'a devreder.<br>7.7 Müşteri, Nanodrag tarafından geri çekilene kadar devredilen talepleri tahsil etme hakkına sahiptir. Geri çekilme, müşterinin ödeme yükümlülüklerini düzgün bir şekilde yerine getirmemesi durumunda mümkündür. Geri çekilmeden sonra müşteri, talebin geçerli kılınması için gerekli tüm bilgileri Nanodrag'a sağlamalı, belgeleri teslim etmeli ve borçlulara devri bildirmelidir.<br>7.8 Nanodrag için mevcut teminatların gerçekleşebilir değeri, Nanodrag'ın tüm taleplerini %50'den fazla aşıyorsa, Nanodrag, müşterinin talebi üzerine, kendi seçimine bağlı olarak teminatları serbest bırakmakla yükümlüdür.<br>7.9 Nanodrag'ın mülkiyetin korunmasını ileri sürmesi, sözleşmeden çekilme olarak kabul edilmez; bu, ancak açıkça yazılı olarak beyan edilirse geçerlidir. Müşterinin mülkiyetin korunması altındaki mallar üzerindeki mülkiyet hakkı, müşterinin sözleşmesel yükümlülüklerini yerine getirmemesi durumunda sona erer."
                },
                {
                    "title": "8. Garanti",
                    "body": "8.1 Kusurlu olduğu iddia edilen mallar, orijinal ambalajında veya eşdeğer bir ambalajda Nanodrag'a inceleme için iade edilmelidir. Nanodrag, garanti talebi haklı ve garanti süresi içinde yapıldığında kusurları giderecektir. Nanodrag, kusurun onarılması için gerekli olan masrafları üstlenir; kusurun onarılması için onarım veya ikame teslimatı yapılıp yapılmayacağı Nanodrag'ın takdirindedir.<br>8.2 Nanodrag, yasal düzenlemelere uygun olarak kusurun giderilmesini reddetme hakkına sahiptir. Müşteri, Nanodrag'ın kusurlu malların iadesi talebine uymaması durumunda da kusurun giderilmesini reddedebilir.<br>8.3 Müşteri, yasal olarak öngörüldüğü ölçüde sözleşmeden çekilme veya fiyat indirimi hakkına sahiptir. Ancak müşteri, Nanodrag'a iki kez makul bir süre tanıdıktan sonra ve bu süreler başarısız olduktan sonra sözleşmeden çekilme veya indirim hakkına sahiptir; süre belirleme gerekmiyorsa bu geçerli değildir. Sözleşmeden çekilme durumunda, müşteri, kasıtlı veya ihmalkar hasarlar ve malın kullanılmamasından kaynaklanan zararlar için sorumludur.<br>8.4 Nanodrag, bir kusuru kötü niyetle gizlemişse veya BGB madde 444'e göre bir kalite garantisi üstlenmişse, müşterinin hakları yalnızca yasal düzenlemelere tabidir.<br>8.5 Müşterinin tazminat veya masraf talebi varsa, bu talepler bu Genel İşletme Koşullarının 9. bölümündeki düzenlemelere tabidir.<br>8.6 Nanodrag ürünlerine ilişkin bilgiler, özellikle tekliflerde ve broşürlerdeki resimler, çizimler, ağırlık, boyut ve performans bilgileri ortalama değerler olarak anlaşılmalıdır. Bu tür bilgiler, özellikleri taahhüt etmez; yalnızca ürünlerin tanımlanması veya nitelendirilmesi amacıyla kullanılır.<br>8.7 Siparişte açıkça sapma toleransları kararlaştırılmamışsa, ticari sapmalar kabul edilebilir.<br>8.8 Normal aşınma nedeniyle ortaya çıkan kusurlar için Nanodrag sorumluluk kabul etmez. Daha düşük kalite veya kullanılmış mal olarak satılan ürünler için Nanodrag'a karşı kusur talepleri yoktur.<br>8.9 Garanti, işletme veya bakım talimatlarına uyulmaması, teslimat veya hizmetlerde değişiklik yapılması, parçaların değiştirilmesi veya orijinal Nanodrag spesifikasyonlarına uymayan malzemelerin kullanılması durumunda geçersiz olur; müşteri, kusurun bununla ilgili olmadığını kanıtlamadığı sürece.<br>8.10 Müşteri tüccar ise, kusurları yazılı olarak veya faksla bildirmelidir.<br>8.11 Kusur talepleri için zamanaşımı süresi 12 aydır (tüketiciler için 24 ay). Bu, hayat, beden veya sağlık zararları için tazminat talepleri ve Nanodrag'ın sorumluluğunda olan kusurlardan kaynaklanan tazminat talepleri için geçerli değildir; ayrıca kasıtlı veya ağır ihmal nedeniyle ortaya çıkan tazminat talepleri için de geçerli değildir."
                },
                {
                    "title": "9. Sorumluluk Sınırlaması",
                    "body": "9.1 Sözleşmesel yükümlülüklerin ihlali, kusurlu teslimat veya haksız fiil nedeniyle Nanodrag'ın sorumluluğu – diğer sözleşmesel veya yasal sorumluluk şartları saklı kalmak kaydıyla – yalnızca kasıt veya ağır ihmal durumunda veya basit ihmal durumunda, önemli bir sözleşmesel yükümlülüğün ihlal edilmesi durumunda (sözleşmenin amacını tehlikeye atan bir yükümlülük). Basit ihmal durumunda, Nanodrag'ın sorumluluğu, önceden öngörülebilir, sözleşmeye özgü zararlarla sınırlıdır.<br>9.2 Basit ihmal nedeniyle gecikmeli teslimat nedeniyle Nanodrag'ın sorumluluğu, anlaşmaya varılan satın alma fiyatının %5'i ile sınırlıdır.<br>9.3 Bölüm 9.1 – 9.2'de belirtilen sorumluluk hariç tutmaları ve sınırlamaları, BGB madde 444'e göre bir kalite garantisi durumunda (bölüm 9.4'e bakınız), kötü niyetle kusurun gizlenmesi durumunda, hayat, beden veya sağlık zararları için ve yasal olarak zorunlu, değiştirilemeyen ürün sorumluluğu durumunda geçerli değildir.<br>9.4 Nanodrag'a karşı tüm talepler – hangi yasal nedene dayanırsa dayansın – zamanaşımı süresi 12 aydır (tüketiciler için 24 ay) ve teslimattan itibaren başlar. Haksız fiil talepleri için zamanaşımı süresi 12 aydır (tüketiciler için 24 ay) ve müşteri, talep oluşturan koşullar ve sorumlu kişiyi öğrendiği veya öğrenmesi gerektiği andan itibaren başlar. Bu düzenleme, kasıtlı veya ağır ihmal nedeniyle ortaya çıkan yükümlülük ihlalleri ve bölüm 9.3'te belirtilen durumlar için geçerli değildir.<br>9.5 Müşteri aracı ise ve nihai satış bir tüketiciye yapılırsa, müşterinin Nanodrag'a karşı geri çekilme talepleri için yasal zamanaşımı süreleri geçerlidir."
                },
                {
                    "title": "10. Ticari Koruma Hakları ve Telif Hakları",
                    "body": "10.1 Müşteri, Nanodrag tarafından teslim edilen ürünlerin veya hizmetlerin sözleşmeye uygun kullanımı nedeniyle bir ticari koruma hakkı veya telif hakkının ihlali nedeniyle sorumlu tutulursa, Nanodrag, müşteriye kullanım hakkını sağlamayı taahhüt eder; müşteri, bu tür üçüncü taraf talepleri hakkında Nanodrag'ı derhal yazılı olarak bilgilendirir ve Nanodrag'a tüm savunma önlemlerini – hem yasal hem de yasal olmayan – saklı tutar. Sözleşmeye uygun kullanımın makul koşullar altında sürdürülmesi mümkün değilse, Nanodrag, ihlali ortadan kaldırmak için teslimatı veya hizmeti değiştirme veya değiştirme veya teslimatı veya hizmeti geri alma ve kullanım indirimi ile birlikte satın alma fiyatını iade etme hakkına sahiptir.<br>10.2 Müşterinin, Nanodrag'ın önemli sözleşmesel yükümlülüklerini kasıtlı veya ağır ihmalle ihlal etmemesi durumunda, ticari koruma hakları veya telif haklarının ihlali nedeniyle müşterinin başka talepleri yoktur. Bölüm 10.1'de belirtilen sorumluluk, özellikle teslimat veya hizmetin sözleşmeye uygun olmayan kullanımı veya Nanodrag tarafından teslim edilmeyen diğer ürünler veya hizmetlerle kombinasyonu nedeniyle ihlal edilmesi durumunda geçerli değildir."
                },
                {
                    "title": "11. Gizlilik",
                    "body": "11.1 Yazılı olarak açıkça farklı kararlaştırılmadıkça, müşteriye Nanodrag ile siparişler bağlamında iletilen bilgiler, gizli olarak kabul edilmez; gizli karakteri bariz değilse.<br>11.2 Nanodrag, sözleşme ilişkisi bağlamında kişisel verilerin saklandığını ve Nanodrag grubundaki bağlı şirketlere iletilebileceğini belirtir."
                }
            ]
        },
    };




    const langContent = content[lang] || content.EN;

    
            res.render('customer/tearmCondition', {
                ...langContent,
                path: '/TermCondition',
                lang
            });
      
};

exports.getPrivacyPolicy = (req, res, next) => {
    const supportedLangs = allanguages;
    const rawLang = req.params.lang?.toUpperCase() || 'EN';
    const lang = supportedLangs.includes(rawLang) ? rawLang : 'EN';

    const privacyPolicyContent = {
        EN: {
            pageTitle: "Privacy Policy",
            metaDescription: "Read DragLab's Data Protection and Privacy Policy. Learn how we collect, use, and protect your information.",
            dataPolicyTitle: "Data Protection Policy",
            status: "Status:",
            statusDate: "02 - Last Updated: June 2025",
            contactInfo: `
                            The responsible body, i.e. the data controller, within the meaning of the data protection laws
                            is:
                            <br>
                            NanoDrag Technology GmbH<br>
                             Alfred-Herrhausen-Allee 3-5<br>
                             D-65760 Eschborn Germany<br>
                            Tel: +49 6196 400816<br>
                            Fax: +49 6196 400910<br>
                            <span class="highlighted">Email: <a href="mailto:info@drag-lab.de">info@drag-lab.de</a> <br>
                                Website: <a href="https://www.drag-lab.de">www.drag-lab.de</a><br></span>
                            Head office: Eschborn<br>
                            Registration court: Amtsgericht Eschborn - HRB 97258<br>
                            Legal Form: Gesellschaft mit Beschränkter Haftung<br>
                            Trade Register: Eschborn HRB 97258<br>
                            Place of Registration: Eschborn<br>
                           Alfred-Herrhausen-Allee 3-5<br>
                             D-65760 Eschborn Germany<br>
    `,
            sections: [
                {
                    title: "1. The collection of general information",
                    body: `When you visit our website, certain general information is automatically collected and stored in server log files. This may include:

                    <ul>
                        <li>
                            Browser type and version
                        </li>
                        <li>
                            Operating system used
                        </li>
                        <li>
                            Referrer URL
                        </li>
                        <li>
                            Host name of the accessing computer (IP address)
                        </li>
                        <li>
                            Date and time of the server request
                        </li>
                        <li>
                            Other similar data required for secure and stable website operation
                        </li>
                    </ul>
                    <br>
                    This information is technically necessary to ensure a smooth connection setup, system security, and proper delivery of our website content.

                    Although this data does not directly identify a specific individual, it may qualify as personal data under applicable data protection laws.

                    Legal basis: The processing of this data is based on Art. 6(1)(f) GDPR. Our legitimate interest lies in maintaining the functionality, security, and optimization of our website.

                    Storage duration: Log data is stored temporarily and automatically deleted after a maximum of 14 days, unless longer retention is required for security or legal purposes.`
                },
                {
                    title: "2. Cookies",
                    body: `   We use cookies on our website. Cookies are small text files that are stored on your device when you visit our site.
    They help us provide, improve, and personalize our services. <br>

    We differentiate between:
    <ul>
        <li>
            <span class="text-bold">Essential cookies:</span> Required for the basic functioning of the website (e.g. language
            settings, session management).

        </li>
        <li>
            <span class="text-bold">Analytics cookies:</span> Used to collect anonymized data on how users interact with the site
            (e.g. Google Analytics).

        </li>
        <li>
            <span class="text-bold">Marketing cookies:</span> Used by third parties to display personalized ads or track user
            behavior across websites.

        </li>
    </ul>
    <br>
  <span class="text-bold">Legal basis:</span>
    <br>
    <ul>
        <li>
            Essential cookies are processed based on our legitimate interest in ensuring the website’s functionality
            (Art.
            6(1)(f) GDPR).
        </li>
        <li>
            All other cookies (analytics, marketing) are processed only with your explicit consent (Art. 6(1)(a) GDPR),
            which
            you provide via our cookie banner.
        </li>
    </ul>





    You can manage or withdraw your consent at any time through the cookie settings link at the bottom of our website.

    Most browsers accept cookies by default. You can configure your browser to reject cookies or notify you before they
    are set. However, disabling cookies may affect the full functionality of this website.

    For more information, please see our [Cookie Policy].`
                },

                {
                    title: "3. Newsletter",
                    body: `If you subscribe to our newsletter, we will use the personal data you provide (typically your email address) exclusively to send you information about our company, products, services, and updates.
 <br>
 <span class="text-bold"> Subscription process: </span> <br>
We use a double opt-in procedure to verify your identity. After entering your email address, you will receive a confirmation email with a link to finalize your subscription. Only after confirmation will you be added to our mailing list.
 <br>
<span class="text-bold"> Legal basis: </span> <br>
The processing of your data is based on your consent (Art. 6(1)(a) GDPR). You can withdraw your consent at any time with effect for the future by clicking the unsubscribe link in any newsletter or contacting us directly at <a class="highlighted" href="mailto:info@drag-lab.de">info@drag-lab.de</a>.
 <br>
 <span class="text-bold"> Data storage & third-party services: </span> <br>
Your data is stored securely and will not be shared with third parties, except where we use an email service provider (e.g. Mailchimp, Brevo). These providers process data only on our behalf and in accordance with data protection agreements.
 <br>
 <span class="text-bold"> Optional analytics (if used): </span> <br>
Our newsletters may contain tracking pixels to help us understand user engagement. You can opt out at any time by unsubscribing.
`
                },
                {
                    title: "4. Data Collected Through Forms",
                    body: `Our website offers several forms through which you can contact us, request technical support, or register your
    product warranty. When you use these forms, we collect the personal data you provide in order to respond to your
    inquiry or process your request.
    <br>
    <span class="text-bold">The types of data collected may include:</span>
    <ul>
        <li>
            <span class="text-bold">Contact Form:</span> First name, last name, email address, subject, and message
        </li>
        <li>
            <span class="text-bold">Technical Support Form:</span> Contact type (individual/company), company name,
            department, salutation, full name, address details, phone, fax, email, date of failure, device category and
            model, serial number, and description of the issue
        </li>
        <li>
            <span class="text-bold">Warranty Registration Form:</span> Name, email address, date of purchase,
            device category and model, serial number, technical concern, and additional message
        </li>
    </ul>

    <span class="text-bold">Purpose of processing:</span>
    We use the data solely to process your inquiry, provide customer support, and manage warranty or service-related
    follow-ups.
    <br>
    <span class="text-bold">Legal basis:</span>
    Processing is carried out either:
    <ul>
        <li>
            Based on your consent (Art. 6(1)(a) GDPR), given when you submit the form; or
        </li>
        <li>
            Where applicable, for the performance of a contract or pre-contractual measures (Art. 6(1)(b) GDPR).
        </li>
    </ul>

    <br>
    <span class="text-bold">Data retention:</span>
    We retain your data only for as long as necessary to fulfill the purpose of the request, unless statutory retention
    obligations apply (e.g. legal, warranty, or tax-related documentation requirements).
    <br>
    <span class="text-bold"></span>Third-party processors:</span>
    Your data may be processed by authorized employees of DragLab or trusted service providers (e.g. hosting, email, or
    CRM platforms) bound by data protection agreements and confidentiality.`
                }, {
                    title: "5. Use of Microsoft Clarity",
                    body: `
We use Microsoft Clarity, a user behavior analytics tool provided by: <br>

<span class="text-bold">Microsoft Corporation</span><br>
<span class="text-bold">One Microsoft Way, Redmond, WA 98052-6399, USA</span><br>

Clarity uses cookies and similar technologies to collect and process usage data such as mouse movements, page scrolls, click behavior, device information, and referring URLs. This helps us understand how users interact with our website and improve its usability and content structure. <br>

Microsoft may use the collected data for its own business purposes, as described in the <a class="highlighted" href="https://privacy.microsoft.com/" class="highlighted">Microsoft Privacy Statement</a>.

<span class="text-bold">Legal basis:</span>
The use of Microsoft Clarity is based on your consent under Art. 6(1)(a) GDPR, which you provide through our cookie banner. You may withdraw your consent at any time via the cookie settings link at the bottom of our site.

<span class="text-bold">Data transfer:</span>
Data may be transferred to servers in the United States. Microsoft is certified under the EU-U.S. Data Privacy Framework.

<span class="text-bold">Opt-out:</span>
You can control the collection of data by configuring your browser settings or managing your cookie preferences on our website.


`
                },
                {
                    title: "6. Use of Google Analytics",
                    body: `
This website uses Google Analytics, a web analytics service provided by: <br>

<span class="text-bold">Google Ireland Limited</span><br>
Gordon House, Barrow Street<br>
Dublin 4, Ireland<br>

Google Analytics uses cookies to analyze how users interact with our website. The information generated (e.g. IP address, user behavior, browser type) is generally transferred to a Google server in the United States and stored there. We have enabled IP anonymization on this website, which means that your IP address will be shortened within the European Union before being transmitted to Google. <br>

Google processes this data on our behalf under a data processing agreement (as per Art. 28 GDPR). You can learn more about how <a class="highlighted" href="https://policies.google.com/privacy">Google handles personal data here</a>
<br>
<span class="text-bold">Legal basis:</span> <br>
Analytics cookies and the use of Google Analytics are based on your explicit consent (Art. 6(1)(a) GDPR), which you provide through our cookie banner. You can withdraw your consent at any time via the [cookie settings] on our site.
<br>
<span class="text-bold">Retention:</span><br>
User-level and event-level data associated with cookies and user identifiers is retained for a maximum of 14 months, after which it is automatically deleted.
<br>
<span class="text-bold">Opt-out options:</span><br>
You can:<br>    

<ul>
    <li>
        Withdraw consent via our cookie settings        
    </li>
    <li>
        Install the official browser plugin: Google Analytics Opt-out Add-on
    </li>
    <li>
        Set your browser to block cookies
    </li>
</ul>

`
                },
                {
                    title: "7. Use of Google Ads Conversion Tracking",
                    body: `
    Our website uses the conversion tracking feature of Google Ads, a service provided by: <br>

<span class="text-bold"> Google Ireland Limited </span> <br>
Gordon House, Barrow Street<br>
Dublin 4, Ireland<br>

When you click on an ad served by Google, a cookie is placed on your device. This cookie enables us to track conversions — for example, whether you completed a form or visited a specific page. These cookies expire after 30 days and do not contain personally identifiable information.<br>

However, if you visit certain pages while the cookie is active, Google and we may recognize that you clicked on an ad and were redirected to our site. This allows Google to compile conversion statistics for us (e.g. total number of conversions). We do not receive any data that personally identifies users.

<span class="text-bold">Legal basis:</span><br>
The use of Google Ads and conversion tracking cookies is based on your explicit consent (Art. 6(1)(a) GDPR), provided through our cookie banner.

<span class="text-bold"></span>Data sharing and profiling:</span><br>
Google may associate your data with your Google account if you are signed in and may use it for personalized advertising purposes in accordance with their <a class="highlighted" href="https://policies.google.com/privacy">privacy policy </a> <br>

<span class="text-bold">Withdrawal and Opt-out:</span><br>
You can:
<ul>
    <li>
        Withdraw consent at any time through our [cookie settings]
    </li>
    <li>
        Disable interest-based advertising via your Google Ads settings
    </li>
    <li>
        Block cookies from the domain googleadservices.com in your browser
    </li>
</ul>
`
                },
                {
                    title: "8. Your Data Protection Rights",
                    body: `As a data subject under the General Data Protection Regulation (GDPR), you have the following rights with regard to your personal data:
<ul>
    <li>
      <span class="text-bold">Right of access (Art. 15 GDPR):</span> You have the right to request information about the personal data we hold about you.        
    </li>
    <li>
       <span class="text-bold">Right to rectification (Art. 16 GDPR):</span> You may request correction of inaccurate or incomplete personal data.
    </li>
    <li>
      <span class="text-bold"> Right to erasure (Art. 17 GDPR):</span> You may request the deletion of your personal data, provided there is no legal obligation for us to retain it.
    </li>
    <li>
       <span class="text-bold">Right to restriction of processing (Art. 18 GDPR):</span> You may request that we restrict the processing of your data under certain conditions.
    </li>
    <li>
       <span class="text-bold">Right to data portability (Art. 20 GDPR):</span> You have the right to receive your personal data in a structured, commonly used, and machine-readable format and to transmit it to another controller.
    </li>
    <li>
       <span class="text-bold">Right to object (Art. 21 GDPR):</span> You may object to the processing of your personal data where processing is based on legitimate interests.
    </li>
    <li>
       <span class="text-bold">Right to withdraw consent (Art. 7(3) GDPR):</span> If processing is based on your consent, you may withdraw it at any time with future effect.
    </li>
</ul>
To exercise your rights, please contact our Data Protection Officer at: <br>
Email: <a class="highlighted" href="mailto:info@drag-lab.de">info@drag-lab.de</a> <br>
We may require verification of your identity before processing your request. <br>

You also have the right to lodge a complaint with a supervisory authority, such as: <br>
<a class="highlighted" href="https://datenschutz.hessen.de/">Der Hessische Beauftragte für Datenschutz und Informationsfreiheit</a>


`
                },
                {
                    title: "9. Changes to our Data Protection Policy",
                    body: `We may update this Privacy Policy from time to time to reflect changes in legal requirements, our services, or how we process personal data. <br>

When we make changes, we will update the “Effective Date” at the top of this page. If the changes are material, we may also notify you by prominently posting a notice on our website or, where appropriate, via email. <br>

We encourage you to review this Privacy Policy periodically to stay informed about how we protect your personal data. <br>

The current version of this Privacy Policy is always available at <a class="highlighted" href="https://www.drag-lab.de/EN/PrivacyPolicy">privacy policy </a>`
                },
                {
                    title: "10.  Contacting Our Data Protection Officer",
                    body: `
                            If you have any questions regarding the processing of your personal data or wish to exercise your data protection rights, you may contact our Data Protection Officer directly: <br>

           <span class="text-bold">Data Protection Officer</span><br>
             <span class="text-bold"> DragLab Technology GmbH</span><br>
                            Email: <a class="highlighted" href="mailto:info@drag-lab.de">info@drag-lab.de</a><br>

                You may also lodge a complaint with the relevant data protection supervisory authority: <br>

           <a class="highlighted" href="https://datenschutz.hessen.de/">Der Hessische Beauftragte für Datenschutz und Informationsfreiheit</a>   <br>
               <span class="text-bold"> Postal Address: </span> Postfach 3163, 65021 Wiesbaden, Germany <br>

                            If you have any questions regarding data protection, please contact:

                            Data Protection Officer of Nanodrag Technology GmbH<br>

                            You also have the right to contact the responsible supervisory authority at any time.`
                }









            ]
        },



        TR: {
            pageTitle: "Gizlilik Politikası",
            metaDescription: "DragLab'ın Gizlilik Politikasını okuyun ve bilgilerinizi nasıl topladığımızı, kullandığımızı ve koruduğumuzu öğrenin.",
            dataPolicyTitle: "Veri Koruma Politikası",
            status: "Durum:",
            statusDate: "02 - Son Güncelleme: Haziran 2025",
            contactInfo: `<br>  <span class=\"text-bold\">İletişim Bilgileri</span><br> <span class=\"text-bold\">DragLab Technology GmbH</span><br>    E-Mail: <a class=\"highlighted\" href=\"mailto:info@drag-lab.de\">info@drag-lab.de</a><br><br>  DragLab Technology GmbH<br>    Mergenthalerallee 10-12<br>    D-65760 Eschborn, Almanya<br>    Tel: +49 6196 400816<br>    Fax: +49 6196 400910<br>    E-Mail: <a href=\"mailto:info@drag-lab.de\">info@drag-lab.de</a> <br>    Website: <a href=\"https://www.drag-lab.de\">www.drag-lab.de</a><br>    Merkez: Eschborn<br>    Ticaret Sicil No: Eschborn Ticaret Mahkemesi - HRB 97258<br>    Hukuki Form: Sınırlı Sorumluluk Şirketi (GmbH)<br>    Kayıt Yeri: Eschborn<br>`,
            sections: [
                {
                    "title": "1. Genel Bilgilerin Toplanması",
                    "body": "Web sitemizi ziyaret ettiğinizde, belirli genel bilgiler otomatik olarak toplanır ve sunucu günlük dosyalarında saklanır. Bunlar şunları içerebilir:\n<ul>\n<li>Tarayıcı türü ve sürümü</li>\n<li>Kullanılan işletim sistemi</li>\n<li>Yönlendiren URL</li>\n<li>Erişen bilgisayarın ana bilgisayar adı (IP adresi)</li>\n<li>Sunucu talebinin tarihi ve saati</li>\n<li>Web sitesinin güvenli ve istikrarlı çalışması için gerekli olan diğer benzer veriler</li>\n</ul>\n<br>\nBu bilgiler, sorunsuz bir bağlantı, sistem güvenliği ve web sitemizin içeriğinin doğru teslimatı için teknik olarak gereklidir.\n<br>\nBu veriler belirli bir kişinin doğrudan tanımlanmasını mümkün kılmasa da, geçerli veri koruma yasalarına göre kişisel veri olarak kabul edilebilir.\n<br><br>\n<strong>Hukuki Dayanak:</strong> Bu verilerin işlenmesi, DSGVO Madde 6(1)(f) uyarınca meşru menfaatimize dayanmaktadır. Meşru menfaatimiz, web sitemizin işlevselliğini, güvenliğini ve optimizasyonunu sağlamaktır.\n<br><br>\n<strong>Depolama Süresi:</strong> Günlük veriler geçici olarak saklanır ve en geç 14 gün sonra otomatik olarak silinir, ancak güvenlik veya yasal nedenlerle daha uzun süre saklanması gerekebilir."
                },
                {
                    "title": "2. Çerezler",
                    "body": "Web sitemizde çerezler kullanıyoruz. Çerezler, web sitemizi ziyaret ettiğinizde cihazınıza kaydedilen küçük metin dosyalarıdır. Hizmetlerimizi sağlamak, iyileştirmek ve kişiselleştirmek için bize yardımcı olurlar.\n<br><br>\nŞunları ayırt ediyoruz:\n<ul>\n<li><span class=\"text-bold\">Temel Çerezler:</span> Web sitesinin temel işlevselliği için gereklidir (örneğin, dil ayarları, oturum yönetimi).</li>\n<li><span class=\"text-bold\">Analiz Çerezleri:</span> Web sitesinin kullanımına ilişkin anonimleştirilmiş veriler toplamak için kullanılır (örneğin, Google Analytics).</li>\n<li><span class=\"text-bold\">Pazarlama Çerezleri:</span> Üçüncü taraflar tarafından, kişiselleştirilmiş reklamlar göstermek veya web siteleri arasında kullanıcı davranışını izlemek için kullanılır.</li>\n</ul>\n<br>\n<span class=\"text-bold\">Hukuki Dayanak:</span>\n<ul>\n<li>Temel çerezler, web sitesinin işlevselliği konusundaki meşru menfaatimize dayanarak işlenir (DSGVO Madde 6(1)(f)).</li>\n<li>Diğer tüm çerezler (analiz, pazarlama) yalnızca açık rızanızla işlenir (DSGVO Madde 6(1)(a)), bu rıza çerez bildirimimiz aracılığıyla verilir.</li>\n</ul>\n<br>\nRızanızı, web sitemizin altındaki Çerez Ayarları bağlantısı aracılığıyla istediğiniz zaman yönetebilir veya geri çekebilirsiniz.\n<br><br>\nÇoğu tarayıcı çerezleri varsayılan olarak kabul eder. Ancak, tarayıcınızı çerezleri reddedecek veya çerezler ayarlanmadan önce sizi bilgilendirecek şekilde ayarlayabilirsiniz. Ancak, çerezlerin devre dışı bırakılması web sitesinin tam işlevselliğini etkileyebilir.\n<br><br>\nDaha fazla bilgi için lütfen [Çerez Politikamıza] bakın."
                },
                {
                    "title": "3. Bülten",
                    "body": "Bültenimize kaydolursanız, sağladığınız kişisel verileri (genellikle e-posta adresiniz) yalnızca şirketimiz, ürünlerimiz, hizmetlerimiz ve haberlerimiz hakkında bilgi göndermek için kullanıyoruz.\n<br><br>\n<span class=\\\"text-bold\\\">Kayıt Prosedürü:</span>\n<br>\nKimliğinizi doğrulamak için Çift Onaylama (Double-Opt-In) prosedürünü kullanıyoruz. E-posta adresinizi girdikten sonra, kaydınızı tamamlamak için bir bağlantı içeren bir onay e-postası alacaksınız. Onayladıktan sonra dağıtım listemize eklenirsiniz.\n<br><br>\n<span class=\\\"text-bold\\\">Hukuki Dayanak:</span>\n<br>\nVerilerinizin işlenmesi, verdiğiniz rızaya dayanmaktadır (DSGVO Madde 6(1)(a)). Rızanızı, bültenlerdeki abonelikten çıkış bağlantısına tıklayarak veya doğrudan <a class=\\\"highlighted\\\" href=\\\"mailto:info@drag-lab.de\\\">info@drag-lab.de</a> adresine e-posta göndererek geri çekebilirsiniz.\n<br><br>\n<span class=\\\"text-bold\\\">Veri Depolama ve Üçüncü Taraf Hizmet Sağlayıcılar:</span>\n<br>\nVerileriniz güvenli bir şekilde saklanır ve e-posta hizmet sağlayıcıları (örneğin, Mailchimp, Brevo) gibi üçüncü taraflara aktarılmaz, bu sağlayıcılar yalnızca bizim adımıza ve veri koruma anlaşmaları çerçevesinde verileri işler.\n<br><br>\n<span class=\\\"text-bold\\\">İsteğe Bağlı Analizler (varsa):</span>\n<br>\nBültenlerimiz, kullanıcı davranışını daha iyi anlamamıza yardımcı olan izleme pikselleri içerebilir. Bu izlemeyi devre dışı bırakmak için istediğiniz zaman abonelikten çıkabilirsiniz."
                },
                {
                    "title": "4. Formlar aracılığıyla toplanan veriler",
                    "body": "Web sitemiz, bizimle iletişime geçebileceğiniz, teknik destek talep edebileceğiniz veya ürün garantinizi kaydedebileceğiniz çeşitli formlar sunar. Bu formları kullandığınızda, talebinizi işlemek için sağladığınız kişisel verileri toplarız.\n<br><br>\n<span class=\"text-bold\">Toplanan veriler şunları içerebilir:</span>\n<ul>\n<li> <span class=\"text-bold\">İletişim Formu:</span> Ad, Soyad, E-posta Adresi, Konu ve Mesaj</li>\n<li><span class=\"text-bold\">Destek Formu:</span> İletişim Türü (Birey/Şirket), Şirket Adı, Departman, Hitap, Tam Ad, Adres Bilgileri, Telefon, Faks, E-posta, Hata Tarihi, Cihaz Kategorisi ve Modeli, Seri Numarası ve Hata Açıklaması</li>\n<li><span class=\"text-bold\">Garanti Kaydı:</span> İsim, E-posta Adresi, Satın Alma Tarihi, Cihaz Kategorisi ve Modeli, Seri Numarası, Teknik Sorgu ve Ek Mesaj</li>\n</ul>\n<br>\n<span class=\"text-bold\">İşleme Amacı:</span>\nVerileriniz yalnızca talebinizi işlemek, müşteri hizmetleri sağlamak ve garanti veya servis amaçları için kullanılır.\n<br><br>\n<span class=\"text-bold\">Hukuki Dayanak:</span>\n<ul>\n<li>Formu gönderirken verdiğiniz rızaya dayalı olarak (DSGVO Madde 6(1)(a)); veya</li>\n<li>Gerekirse bir sözleşmenin ifası veya sözleşme öncesi tedbirler için (DSGVO Madde 6(1)(b)).</li>\n</ul>\n<br><br>\n<span class=\"text-bold\">Depolama Süresi:</span>\nVerileriniz yalnızca talebinizi işlemek için gerekli olduğu sürece saklanır, yasal saklama yükümlülükleri (örneğin garanti, vergi veya yasal gereklilikler) olmadıkça.\n<br><br>\n<span class=\"text-bold\">Harici Hizmet Sağlayıcılar:</span>\nVerileriniz, gizlilik ve veri koruma taahhütlerine bağlı olan yetkili DragLab çalışanları veya görevlendirilmiş hizmet sağlayıcılar (örneğin barındırma, e-posta veya CRM sağlayıcıları) tarafından işlenebilir."
                },
                {
                    "title": "5. Microsoft Clarity'nin Kullanımı",
                    "body": "Kullanıcı davranış analiz aracı Microsoft Clarity'yi kullanıyoruz, sağlayıcısı:<br><br>\n<span class=\"text-bold\">Microsoft Corporation</span><br>\n<span class=\"text-bold\">One Microsoft Way, Redmond, WA 98052-6399, ABD</span><br><br>\nClarity, çerezler ve benzer teknolojiler kullanarak fare hareketleri, kaydırma davranışı, tıklama davranışı, cihaz bilgileri ve yönlendiren URL'ler gibi verileri toplar ve işler. Bu veriler, kullanıcı davranışını daha iyi anlamamıza ve web sitemizin kullanılabilirliğini ve yapısını optimize etmemize yardımcı olur.\n<br><br>\nMicrosoft ayrıca toplanan verileri kendi ticari amaçları için de kullanabilir; bu, <a class=\"highlighted\" href=\"https://privacy.microsoft.com/\">Microsoft'un Gizlilik Bildirimi</a>nde açıklanmıştır.\n<br><br>\n<span class=\"text-bold\">Hukuki Dayanak:</span><br>\nMicrosoft Clarity'nin kullanımı, Çerez Bildirimimiz aracılığıyla verdiğiniz rızaya dayanmaktadır (DSGVO Madde 6(1)(a)). Rızanızı, web sitemizin altındaki Çerez Ayarları bağlantısı aracılığıyla istediğiniz zaman geri çekebilirsiniz.\n<br><br>\n<span class=\"text-bold\">Veri Aktarımı:</span><br>\nVeriler ABD'deki sunuculara aktarılabilir. Microsoft, AB-ABD Veri Gizliliği Çerçevesi kapsamında sertifikalandırılmıştır.\n<br><br>\n<span class=\"text-bold\">Opt-out:</span><br>\nTarayıcı ayarlarınız veya web sitemizdeki çerez tercihlerinizi yöneterek veri toplama işlemini kontrol edebilirsiniz."
                },
                {
                    "title": "6. Google Analytics'in Kullanımı",
                    "body": "Bu web sitesi, bir web analiz hizmeti olan Google Analytics'i kullanmaktadır. Sağlayıcısı:<br><br>\n<span class=\"text-bold\">Google Ireland Limited</span><br>\nGordon House, Barrow Street<br>\nDublin 4, İrlanda<br><br>\nGoogle Analytics, web sitemizin kullanımını analiz etmek için çerezler kullanır. Oluşturulan bilgiler (örneğin IP adresi, kullanıcı davranışı, tarayıcı türü) genellikle ABD'deki bir Google sunucusuna iletilir ve orada saklanır.\n<br><br>\nWeb sitemizde IP anonimleştirmeyi etkinleştirdik, böylece IP adresiniz Avrupa Birliği içinde kısaltılır ve ardından Google'a iletilir.\n<br><br>\nGoogle, DSGVO Madde 28 uyarınca bir veri işleme sözleşmesi kapsamında bizim adımıza bu verileri işler. Google'ın kişisel verilerle nasıl başa çıktığına dair daha fazla bilgiye <a class=\"highlighted\" href=\"https://policies.google.com/privacy\">buradan</a> ulaşabilirsiniz.\n<br><br>\n<span class=\"text-bold\">Hukuki Dayanak:</span>\nAnaliz çerezlerinin ve Google Analytics'in kullanımı, Çerez Bildirimimiz aracılığıyla verdiğiniz açık rızaya dayanmaktadır (DSGVO Madde 6(1)(a)). Rızanızı, [Çerez Ayarları] aracılığıyla istediğiniz zaman geri çekebilirsiniz.\n<br><br>\n<span class=\"text-bold\">Depolama Süresi:</span><br>\nÇerezler veya kullanıcı kimlikleriyle ilişkilendirilen kullanıcı ve olay düzeyindeki veriler en fazla 14 ay saklanır ve ardından otomatik olarak silinir.\n<br><br>\n<span class=\"text-bold\">Opt-out Seçenekleri:</span><br>\n<ul>\n<li>Rızanızı [Çerez Ayarları] aracılığıyla geri çekin</li>\n<li>Resmi tarayıcı eklentisi: Google Analytics Opt-out'u yükleyin</li>\n<li>Tarayıcınızı çerezleri engelleyecek şekilde yapılandırın</li>\n</ul>"
                },
                {
                    "title": "7. Google Ads Dönüşüm Takibinin Kullanımı",
                    "body": `Web sitemiz, bir hizmet olan Google Ads dönüşüm takibini kullanmaktadır:<br><br>
                            <span class=\"text-bold\">Google Ireland Limited</span><br>
                            Gordon House, Barrow Street<br>
                            Dublin 4, İrlanda<br><br>
                            Google tarafından yayınlanan bir reklama tıkladığınızda, cihazınıza bir çerez kaydedilir. Bu çerez, belirli işlemlerin gerçekleştirilip gerçekleştirilmediğini izlememizi sağlar - örneğin, bir formun doldurulup doldurulmadığını veya belirli bir sayfanın ziyaret edilip edilmediğini. Bu çerezler 30 gün geçerlidir ve kişisel veriler içermez.<br><br>
                            Çerezin geçerliliği süresi içinde belirli sayfaları ziyaret ederseniz, Google ve biz, bir reklama tıkladığınızı ve web sitemize yönlendirildiğinizi anlayabiliriz. Bu, Google'ın bizim için dönüşüm istatistikleri oluşturmasını sağlar. Ancak, kullanıcıları kişisel olarak tanımlamamıza olanak tanıyan hiçbir bilgi almayız.<br><br>
                            <strong>Hukuki Dayanak:</strong><br>
                            Google Ads ve dönüşüm takibi çerezlerinin kullanımı, Çerez Bildirimimiz aracılığıyla verdiğiniz açık rızaya dayanmaktadır (DSGVO Madde 6(1)(a)).<br><br>
                            <strong>Veri Paylaşımı ve Profil Oluşturma:</strong><br>
                            Google, verilerinizi Google Hesabınızla ilişkilendirebilir ve bunları Google'ın <a class=\"highlighted\" href=\"https://policies.google.com/privacy\">Gizlilik Politikası</a> uyarınca kişiselleştirilmiş reklamlar için kullanabilir.<br><br>
                            <strong>Reddetme ve Opt-out:</strong><br>
                            Rızanızı [Çerez Ayarları] aracılığıyla geri çekebilir veya tarayıcı ayarlarınızı değiştirerek çerezleri reddedebilirsiniz.<br><br>
                            <ul>
                            <li>Rızanızı [Çerez Ayarları] aracılığıyla istediğiniz zaman geri çekin</li>
                            <li>Resmi tarayıcı eklentisi: Google Analytics Opt-out'u yükleyin</li>
                            <li>Tarayıcınızı çerezleri engelleyecek şekilde yapılandırın</li>
                            </ul>`
                },
                {
                    "title": "8. Veri Koruma Haklarınız",
                    "body": `DSGVO uyarınca veri koruma haklarınız şunlardır:
                            <ul>    
                            <li>Erişim Hakkı: Kişisel verilerinize erişim talep etme hakkına sahipsiniz.</li>
                            <li>Düzeltme Hakkı: Yanlış veya eksik verilerin düzeltilmesini talep etme hakkına sahipsiniz.</li>
                            <li>Silme Hakkı: Kişisel verilerinizin silinmesini talep etme hakkına sahipsiniz.</li>
                            <li>İtiraz Hakkı: Verilerinizin işlenmesine itiraz etme hakkına sahipsiniz.</li>
                            <li>Veri Taşınabilirliği Hakkı: Verilerinizi başka bir hizmet sağlayıcıya aktarma hakkına sahipsiniz.</li>
                            </ul>
                            İşleme faaliyetlerimizle ilgili sorularınız veya veri koruma haklarınızı kullanmak isterseniz, lütfen veri koruma sorumlumuzla iletişime geçin:<br>
                            E-Mail: <a class=\"highlighted\" href=\"mailto:data.protection@draglab.com\">data.protection@draglab.com</a><br>
                            Kimlik doğrulaması için ek bilgiler talep edebiliriz.<br><br>
                            Ayrıca, ilgili veri koruma otoritesine şikayette bulunma hakkınız da vardır:<br>
                            <a class=\"highlighted\" href=\"https://datenschutz.hessen.de/\">Hessen Veri Koruma ve Bilgi Özgürlüğü Komiseri</a>`
                },
                {
                    "title": "9. Gizlilik Politikasındaki Değişiklikler",
                    "body": `Gizlilik politikamızda zaman zaman değişiklik yapma hakkını saklı tutuyoruz. Değişiklikler yapıldığında, güncellenmiş politikayı web sitemizde yayınlayacağız. Lütfen düzenli olarak bu sayfayı kontrol edin.
                            <br><br>
                            Son güncelleme: 01.01.2023`
                },
                {
                    "title": "10. Veri Koruma Sorumlusu ile İletişim",
                    "body": `Kişisel verilerinizin işlenmesi hakkında sorularınız varsa veya veri koruma haklarınızı kullanmak istiyorsanız, doğrudan veri koruma sorumlumuzla iletişime geçebilirsiniz:<br><br>
                            <span class=\"text-bold\">Veri Koruma Sorumlusu</span><br>
                            <span class=\"text-bold\">DragLab Technology GmbH</span><br>
                            E-Mail: <a class=\"highlighted\" href=\"mailto:data.protection@draglab.com\">data.protection@draglab.com</a><br><br>
                            Ayrıca, ilgili veri koruma otoritesine şikayette bulunma hakkınız da vardır:<br>
                            <a class=\"highlighted\" href=\"https://datenschutz.hessen.de/\">Hessen Veri Koruma ve Bilgi Özgürlüğü Komiseri</a><br><br>
                            <span class=\"text-bold\">Posta Adresi:</span> Postfach 3163, 65021 Wiesbaden, Almanya<br><br>
                            Veri koruma ile ilgili sorularınız için lütfen Nanodrag Technology GmbH'nin veri koruma sorumlusuna başvurun.`}
            ]
        },
    };



    res.render('customer/PrivacyPolicy', {
        lang,
        privacyPolicyContent,
        pageTitle: {
            EN: 'Privacy Policy',
            TR: 'Gizlilik Politikası',

        }[lang],
        metaDescription: {
            EN: 'Read DragLab’s Privacy Policy and learn how we handle your data.',
            TR: 'DragLab\'ın Gizlilik Politikasını okuyun ve bilgilerinizi nasıl işlediğimizi öğrenin.',

        }[lang],
        lang,
        privacyPolicyContent

    });



};
exports.getDataProtection = (req, res, next) => {
    const lang = req.params.lang?.toUpperCase() || req.query.lang?.toUpperCase() || 'EN';

    const translations = {
        EN: {
            pageTitle: 'Data Protection Policy - DragLab',
            metaDescription: 'Learn how DragLab protects your personal data. Read our Data Protection Policy covering privacy, security, consent, and international data handling.',
            ogTitle: 'Data Protection Policy | DragLab',
            ogDescription: 'Your privacy matters. Learn how DragLab collects, uses, and safeguards your personal data in accordance with GDPR, CCPA, and international standards.',
            ogImage: 'https://yourdomain.com/assets/Imgs/SEO/dataprotection.jpg',
            sectionHeading: 'Data Protection Policy',
            content: [
                { title: 'Commitment to Privacy', text: 'At DragLab, we prioritize the protection of your personal data and are committed to ensuring its security and confidentiality. This includes any data that can identify you, such as your name, contact details, and any other information you provide to us. We handle your data with the utmost care, ensuring it is only used for legitimate purposes.' },
                { title: 'Data Collection and Usage', text: 'We collect only the data necessary to provide our products and services, improve our offerings, and communicate with you effectively. We are transparent about the types of data we collect, how it is used, and the legal basis for processing your information. Your data is used solely for the purposes it was collected for, and we do not sell or share your information with third parties without your consent.' },
                { title: 'Consent and Control', text: 'Your consent is paramount. We seek your explicit consent before collecting, using, or sharing your personal data. You have the right to withdraw your consent at any time, and we provide clear instructions on how to do so. Additionally, you have control over your personal information, including the right to access, correct, or delete your data.' },
                { title: 'Data Security', text: 'We employ advanced security measures to protect your personal data from unauthorized access, loss, or misuse. This includes encryption, secure servers, and regular security audits to ensure that your information remains safe.' },
                { title: 'Data Retention', text: 'We retain your personal data only for as long as necessary to fulfill the purposes for which it was collected, comply with legal obligations, or resolve disputes. Once the data is no longer needed, it is securely deleted or anonymized.' },
                { title: 'Third-Party Data Sharing', text: 'We only share your personal data with trusted third parties when it is essential for providing our services or when required by law. These parties are contractually obligated to protect your data and use it solely for the intended purpose. We do not sell your data to third parties.' },
                { title: 'International Data Transfers', text: 'As a global company, DragLab may transfer your personal data to countries outside of your home jurisdiction. When we do so, we ensure your data is protected by appropriate safeguards in accordance with international standards.' },
                { title: 'Your Rights', text: 'You have several rights regarding your personal data, including the right to access, correct, update, or delete your information. You can also object to or restrict the processing of your data. We respond to these requests promptly and transparently.' },
                { title: 'Cookies and Tracking Technologies', text: 'We use cookies and similar technologies to enhance your experience, analyze usage, and support marketing efforts. You have control over your preferences and can choose to accept or decline cookies.' },
                { title: 'Data Breach Response', text: 'In the event of a data breach, we have a comprehensive response plan. We will notify affected individuals and authorities in compliance with legal requirements, and we will take steps to mitigate harm and prevent future incidents.' },
                { title: 'Employee Training and Awareness', text: 'Our employees are trained on data protection principles. We maintain a strong culture of privacy awareness and responsibility throughout our team.' },
                { title: 'Compliance with Laws and Regulations', text: 'We comply with all applicable data protection laws, including GDPR and CCPA. We are committed to maintaining the highest standards of data protection worldwide.' },
                { title: 'Children’s Privacy', text: 'Our services are not directed to children under 13, and we do not knowingly collect data from them. If we do collect such data, we delete it immediately.' },
                { title: 'Transparency and Communication', text: 'We are committed to transparency in our data handling practices. If you have any questions or concerns, we are available to assist you.' },
                { title: 'Policy Updates', text: 'We may update this policy to reflect changes in law or our practices. Significant updates will be communicated clearly and made readily available.' }
            ]
        },
        TR: {
            pageTitle: 'Veri Koruma Politikası - DragLab',
            metaDescription: 'DragLab\'ın kişisel verilerinizi nasıl koruduğunu öğrenin. Gizlilik, güvenlik ve uluslararası veri işleme konularını kapsayan Veri Koruma Politikamızı okuyun.',
            ogTitle: 'Veri Koruma Politikası | DragLab',
            ogDescription: 'Gizliliğiniz önemlidir. DragLab\'ın kişisel verilerinizi GDPR, CCPA ve uluslararası standartlara uygun olarak nasıl topladığını, kullandığını ve koruduğunu öğrenin.',
            ogImage: 'https://yourdomain.com/assets/Imgs/SEO/dataprotection.jpg',
            sectionHeading: 'Veri Koruma Politikası',
            content: [
                { title: 'Gizliliğe Bağlılık', text: 'DragLab olarak, kişisel verilerinizin korunmasını önceliklendiriyoruz ve güvenliğini ve gizliliğini sağlamaya kararlıyız. Bu, adınız, iletişim bilgileriniz ve bize sağladığınız diğer bilgiler gibi sizi tanımlayabilecek herhangi bir veriyi içerir. Verileriniz yalnızca meşru amaçlar için kullanılır.' },
                { title: 'Veri Toplama ve Kullanımı', text: 'Ürün ve hizmetlerimizi sağlamak, tekliflerimizi iyileştirmek ve sizinle etkili bir şekilde iletişim kurmak için yalnızca gerekli verileri toplarız. Topladığımız veri türleri, nasıl kullanıldığı ve işleme için yasal dayanak hakkında şeffafız. Verileriniz, toplandığı amaçlar için yalnızca kullanılır ve izniniz olmadan satılmaz veya üçüncü taraflarla paylaşılmaz.' },
                { title: 'Rıza ve Kontrol', text: 'Kişisel verilerinizi toplamadan, kullanmadan veya paylaşmadan önce açık rızanızı talep ederiz. Rızanızı istediğiniz zaman geri çekme hakkına sahipsiniz ve bunu nasıl yapacağınız konusunda net talimatlar sağlıyoruz. Ayrıca, kişisel bilgileriniz üzerinde kontrol sahibisiniz; verilerinize erişme, düzeltme veya silme hakkınız vardır.' },
                { title: 'Veri Güvenliği', text: 'Kişisel verilerinizi yetkisiz erişim, kayıp veya kötüye kullanıma karşı korumak için gelişmiş güvenlik önlemleri uygularız. Bu, şifreleme, güvenli sunucular ve düzenli güvenlik denetimlerini içerir.' },
                { title: 'Veri Saklama', text: 'Kişisel verilerinizi yalnızca toplandığı amaçları yerine getirmek, yasal yükümlülüklere uymak veya anlaşmazlıkları çözmek için gerekli olduğu sürece saklarız. Veri artık gerekli olmadığında, güvenli bir şekilde silinir veya anonimleştirilir.' },
                { title: 'Üçüncü Taraf Veri Paylaşımı', text: 'Hizmetlerimizi sağlamak veya yasal olarak gerekli olduğunda, kişisel verilerinizi yalnızca güvenilir üçüncü taraflarla paylaşırız. Bu taraflar, verilerinizi korumak ve yalnızca amaçlanan amaç için kullanmakla yükümlüdür. Verileriniz üçüncü taraflara satılmaz.' },
                { title: 'Uluslararası Veri Aktarımları', text: 'Küresel bir şirket olarak, kişisel verilerinizi ikamet ettiğiniz yargı alanının dışındaki ülkelere aktarabiliriz. Bunu yaptığımızda, uluslararası standartlara uygun olarak verilerinizin uygun koruma önlemleriyle korunduğundan emin oluruz.' },
                { title: 'Haklarınız', text: 'Kişisel verilerinizle ilgili olarak erişim, düzeltme, güncelleme veya silme hakkınız vardır. Ayrıca, verilerinizin işlenmesine itiraz etme veya kısıtlama hakkınız da vardır. Bu taleplere hızlı ve şeffaf bir şekilde yanıt veririz.' },
                { title: 'Çerezler ve İzleme Teknolojileri', text: 'Deneyiminizi geliştirmek, kullanımı analiz etmek ve pazarlama çabalarını desteklemek için çerezler ve benzer teknolojiler kullanıyoruz. Tercihleriniz üzerinde kontrol sahibisiniz ve çerezleri kabul etmeyi veya reddetmeyi seçebilirsiniz.' },
                { title: 'Veri İhlali Yanıtı', text: 'Bir veri ihlali durumunda, kapsamlı bir yanıt planımız vardır. Etkilenen bireyleri ve yetkilileri yasal gerekliliklere uygun olarak bilgilendiririz ve zararı hafifletmek ve gelecekteki olayları önlemek için adımlar atarız.' },
                { title: 'Çalışan Eğitimi ve Farkındalığı', text: 'Çalışanlarımız veri koruma ilkeleri konusunda eğitilir. Ekibimiz genelinde güçlü bir gizlilik farkındalığı ve sorumluluk kültürü sürdürürüz.' },
                { title: 'Yasalara ve Düzenlemelere Uyum', text: 'GDPR ve CCPA dahil olmak üzere tüm geçerli veri koruma yasalarına uyarız. Dünya çapında en yüksek veri koruma standartlarını sürdürmeye kararlıyız.' },
                { title: 'Çocukların Gizliliği', text: 'Hizmetlerimiz 13 yaşın altındaki çocuklara yönelik değildir ve bilerek onlardan veri toplamayız. Böyle bir veri toplarsak, derhal sileriz.' },
                { title: 'Şeffaflık ve İletişim', text: 'Veri işleme uygulamalarımızda şeffaf olmaya kararlıyız. Herhangi bir sorunuz veya endişeniz varsa, size yardımcı olmak için buradayız.' },
                { title: 'Politika Güncellemeleri', text: 'Yasalar veya uygulamalarımızdaki değişiklikleri yansıtmak için bu politikayı güncelleyebiliriz. Önemli güncellemeler açıkça iletilecek ve kolayca erişilebilir olacaktır.' }
            ]
        },
    };

    const t = translations[lang] || translations.EN;

    res.render('customer/Data-Protection', {
        pageTitle: t.pageTitle,
        metaDescription: t.metaDescription,
        ogTitle: t.ogTitle,
        ogDescription: t.ogDescription,
        ogImage: t.ogImage,
        sectionHeading: t.sectionHeading,
        content: t.content,
        lang
    });

};

exports.getimprint = async (req, res, next) => {
    try {
        const lang = (req.query.lang || req.params.lang || 'EN').toUpperCase();

        const translations = {
            EN: {
                companyName: "Company Name",
                location: "Location",
                representedBy: "Represented by",
                managingPartner: "Managing Partner",
                emailGeneral: "Email (General)",
                website: "Website",
                TrademarkOwnershipTitle: "Trademark Ownership",
                TrademarkOwnership: `Nanodrag Technology GmbH is the legal owner of the registered trademarks "DragLab" and/or "DragLab Technologies", including all associated intellectual property rights and usage.`,
                registrationCourt: "Registration Court",
                registrationNumber: "Registration Number",
                legalForm: "Legal Form",
                registrationPlace: "Place of Registration",
                vatHeading: "Sales tax identification number according to § 27a of the sales tax law",
                taxNumber: "Tax Number",
                contactDetails: "Contact Details",
                tel: "Tel",
                fax: "Fax",
                heroTitle: "Legal Notice (Imprint)",
                pageHeading: "Company Legal Information",
                Responsible: `Responsible for content according to § 55 Abs. 2 RStV:  <br>
                                NANODRAG TECHNOLOGY GmbH<br>
                                Alfred-Herrhausen-Allee 3-5  <br>
                                D-65760 Eschborn  <br>
                                Germany  <br>
                                `

            },
            TR: {
                companyName: "Şirket Adı",
                location: "Konum",
                representedBy: "Temsil Edilen",
                managingPartner: "Yönetici Ortak",
                emailGeneral: "E-posta (Genel)",
                website: "Web Sitesi",
                TrademarkOwnershipTitle: "Ticari Marka Sahipliği",
                TrademarkOwnership: `Nanodrag Technology GmbH, "DragLab" ve/veya "DragLab Technologies" tescilli markalarının yasal sahibidir ve tüm ilgili fikri mülkiyet hakları ve kullanım haklarına sahiptir.`,
                registrationCourt: "Kayıt Mahkemesi",
                registrationNumber: "Kayıt Numarası",
                legalForm: "Hukuki Biçim",
                registrationPlace: "Kayıt Yeri",
                vatHeading: "Katma Değer Vergisi Kimlik Numarası (§ 27a KDV Kanunu'na göre)",
                taxNumber: "Vergi Numarası",
                contactDetails: "İletişim Bilgileri",
                tel: "Tel",
                fax: "Fax",
                heroTitle: "Impressum",
                pageHeading: "Hukuki Şirket Bilgileri",
                Responsible: `İçerikten sorumlu kişi § 55 Abs. 2 RStV'ye göre: <br> NANODRAG TECHNOLOGY GmbH<br> Alfred-Herrhausen-Allee 3-5 <br> D-65760 Eschborn <br> Almanya <br>`
            },
        };

        const meta = {
            EN: {
                title: "Legal Notice (Imprint) – DragLab",
                desc: "View DragLab’s legal disclosure, registration details, and contact information for Germany.",
                heroTitle: "Legal Notice (Imprint)",
                pageHeading: "Company Legal Information"
            },
            TR: {
                title: "Yasal Uyarı (Impressum) – DragLab",
                desc: "DragLab'ın Almanya'daki yasal açıklamalarını, kayıt detaylarını ve iletişim bilgilerini görüntüleyin.",
                heroTitle: "Yasal Uyarı (Impressum)",
                pageHeading: "Şirket Hukuki Bilgileri"
            },
        };


        res.render('customer/imprint', {
            pageTitle: meta[lang].title,
            path: '/imprint',
            lang,
            t: translations[lang],
            meta: meta[lang]
        });
    } catch (err) {
        console.error('Error loading imprint page:', err);
        res.redirect('/');
    }
};

exports.getCodeofEthics = (req, res, next) => {
    const lang = req.params.lang?.toUpperCase() || 'EN'; // 🔄 USE PARAM, not query

    const translations = {
        EN: {
            pageTitle: 'DragLab Code of Ethics',
            metaDescription: 'Read the DragLab Code of Ethics, outlining our values of integrity, sustainability, customer focus, and ethical responsibility.',
            ogTitle: 'Code of Ethics | DragLab ',
            ogDescription: 'Explore how DragLab commits to excellence, sustainability, fairness, and ethical practices across all business areas.',
            ogImage: 'https://yourdomain.com/assets/Imgs/SEO/codeofethics.jpg',
            sectionHeading: 'Code of Ethics',
            closingStatementBold: 'DragLab ’s Code of Ethics is more than a set of guidelines;',
            closingStatement: ' it is a reflection of who we are as a company. We are committed to upholding these principles in all our actions, ensuring that we remain a trusted and respected leader in our industry We encourage all employees, partners, and stakeholders to embrace these values and contribute to our mission of ethical excellence.',
            sections: [
                { title: '', text: 'At DragLab , we are committed to upholding the highest ethical standards in all aspects of our business. This Code of Ethics serves as a guide for our employees, partners, and stakeholders, ensuring that our actions reflect our core values of integrity, respect, and excellence.' },
                { title: 'Integrity and Honesty', text: 'We adhere to the highest standards of integrity, ensuring that our actions are honest and transparent. We build trust by consistently delivering on our commitments and maintaining open communication with all stakeholders.' },
                { title: 'Respect and Fairness', text: 'We treat all individuals with dignity, fostering an inclusive environment where everyone is valued. We are committed to fairness in all our interactions, providing equal opportunities regardless of race, gender, age, religion, or background.' },
                { title: 'Sustainability and Environmental Responsibility', text: 'DragLab is dedicated to sustainability, striving to minimize our environmental impact through responsible resource use, eco-friendly product design, and continuous innovation in sustainable practices.' },
                { title: 'Compliance with Laws and Regulations', text: 'We comply with all applicable laws and regulations in the regions where we operate. We expect all employees and partners to adhere to legal requirements and to conduct business in a manner that reflects our ethical values.' },
                { title: 'Confidentiality and Data Privacy', text: 'We respect the privacy and confidentiality of our customers, employees, and partners. We handle all sensitive information with the utmost care, ensuring that it is protected against unauthorized access and misuse.' },
                { title: 'Commitment to Excellence', text: 'We are committed to excellence in everything we do. Our focus on innovation, quality, and customer satisfaction drives us to continually improve our products and services, striving to exceed expectations.' },
                { title: 'Accountability', text: 'We take responsibility for our actions and their impact on our customers, employees, communities, and the environment. We maintain open channels for reporting unethical behavior and encourage transparency in all aspects of our business.' },
                { title: 'Conflict of Interest', text: 'We avoid conflicts of interest that could compromise our integrity or the trust placed in us by our customers and partners. Any potential conflicts are disclosed and managed appropriately to maintain our ethical standards.' },
                { title: 'Anti-Bribery and Corruption', text: 'DragLab has a zero-tolerance policy for bribery and corruption. We conduct all business transactions transparently and ethically, ensuring that we do not engage in or condone any form of corrupt practices.' },
                { title: 'Social Responsibility', text: 'We are committed to making a positive impact on society through our business activities. We support community initiatives, encourage volunteerism, and strive to be a responsible corporate citizen.' },
                { title: 'Health and Safety', text: 'We prioritize the health and safety of our employees, customers, and partners. We are committed to maintaining a safe and healthy work environment, adhering to all relevant safety regulations, and promoting wellness initiatives.' },
                { title: 'Innovation and Continuous Improvement', text: 'Innovation is at the heart of DragLab. We foster a culture of continuous improvement, encouraging creativity and experimentation while adhering to our ethical standards. We believe that innovation should always align with our commitment to ethical practices' },
                { title: 'Customer Focus', text: 'Our customers are central to our mission. We are dedicated to understanding their needs, delivering high-quality products and services, and ensuring customer satisfaction through ethical business practices and open communication.' },
                { title: 'Collaboration and Teamwork', text: 'We believe in the power of collaboration and teamwork. By working together, we can achieve our goals and create value for our customers and stakeholders. We foster a culture of mutual respect, trust, and shared success.' },
                { title: 'Ethical Marketing and Advertising', text: 'We are committed to honest and ethical marketing practices. Our advertising is truthful, non-deceptive, and reflects the quality and value of our products and services. We do not engage in misleading or exaggerated claims.' },
                { title: 'Supply Chain Responsibility', text: 'We expect our suppliers and partners to share our commitment to ethical practices. We work closely with them to ensure that our supply chain operates in a socially responsible and environmentally sustainable manner.' },
                { title: 'Intellectual Property', text: 'We respect intellectual property rights and expect others to do the same. We are committed to protecting our intellectual property and ensuring that our innovations are used in ways that align with our ethical standards.' },
                { title: 'Transparency and Disclosure', text: 'We believe in transparency in our business operations. We are committed to providing accurate and timely information to our stakeholders, ensuring that they are informed about our activities, performance, and ethical practices.' },
                { title: 'Employee Development', text: 'We invest in the growth and development of our employees. We provide opportunities for continuous learning, skill development, and career advancement, ensuring that our workforce is equipped to meet the challenges of tomorrow.' }
            ]
        },
        TR: {
            pageTitle: 'Etik Kuralları - DragLab',
            metaDescription: 'DragLab Etik Kurallarını okuyun; dürüstlük, sürdürülebilirlik, müşteri odaklılık ve etik sorumluluk değerlerimizi özetler.',
            ogTitle: 'Etik Kuralları | DragLab',
            ogDescription: 'DragLab’ın tüm iş alanlarında mükemmeliyet, sürdürülebilirlik, adalet ve etik uygulamalara nasıl bağlı olduğunu keşfedin.',
            ogImage: 'https://yourdomain.com/assets/Imgs/SEO/codeofethics.jpg',
            sectionHeading: 'Etik Kuralları',
            closingStatement: 'DragLab’ın Etik Kuralları, bir dizi yönergeden daha fazlasıdır; kim olduğumuzun bir yansımasıdır. Bu ilkeleri tüm eylemlerimizde sürdürmeye kararlıyız ve sektörümüzde güvenilir ve saygın bir lider olmaya devam ediyoruz.',
            sections: [
                { title: '', text: 'DragLab olarak işimizin her alanında en yüksek etik standartları sürdürmeye kararlıyız. Bu Etik Kurallar, çalışanlarımız, ortaklarımız ve paydaşlarımız için bir rehber olarak hizmet eder ve eylemlerimizin dürüstlük, saygı ve mükemmeliyet gibi temel değerlerimizi yansıtmasını sağlar.' },
                { title: 'Dürüstlük ve Doğruluk', text: 'En yüksek dürüstlük standartlarına bağlıyız, eylemlerimizin dürüst ve şeffaf olmasını sağlıyoruz. Taahhütlerimizi tutarak ve tüm paydaşlarla açık iletişim kurarak güven inşa ediyoruz.' },
                { title: 'Saygı ve Adalet', text: 'Tüm bireylere saygı ile davranıyoruz, herkesin değerli olduğu kapsayıcı bir ortamı teşvik ediyoruz. Irk, cinsiyet, yaş, din veya geçmiş ne olursa olsun eşit fırsatlar sunarak tüm etkileşimlerimizde adalete bağlıyız.' },
                { title: 'Sürdürülebilirlik ve Çevresel Sorumluluk', text: 'DragLab, sürdürülebilirliğe kendini adamıştır ve sorumlu kaynak kullanımı, çevre dostu ürün tasarımı ve sürdürülebilir uygulamalarda sürekli yenilik yoluyla çevresel etkilerimizi en aza indirmeye çalışmaktadır.' },
                { title: 'Yasalara ve Düzenlemelere Uyum', text: 'Faaliyet gösterdiğimiz bölgelerde geçerli tüm yasa ve düzenlemelere uyuyoruz. Tüm çalışanlarımızın ve ortaklarımızın yasal gerekliliklere uymasını ve işlerini etik değerlerimizi yansıtan bir şekilde yürütmesini bekliyoruz.' },
                { title: 'Gizlilik ve Veri Koruma', text: 'Müşterilerimizin, çalışanlarımızın ve ortaklarımızın gizliliğine ve mahremiyetine saygı duyuyoruz. Tüm hassas bilgileri en üst düzeyde özenle ele alıyor ve yetkisiz erişim ve kötüye kullanıma karşı koruyoruz.' },
                { title: 'Mükemmeliyete Bağlılık', text: 'Yaptığımız her şeyde mükemmelliğe bağlıyız. Yenilik, kalite ve müşteri memnuniyetine odaklanmamız, ürünlerimizi ve hizmetlerimizi sürekli olarak iyileştirmemizi sağlar.' },
                { title: 'Hesap Verebilirlik', text: 'Eylemlerimiz ve bunların müşterilerimiz, çalışanlarımız, topluluklarımız ve çevre üzerindeki etkileri için sorumluluk alıyoruz. Etik olmayan davranışları bildirmek için açık kanallar tutuyor ve işimizin tüm yönlerinde şeffaflığı teşvik ediyoruz.' },
                { title: 'Çıkar Çatışması', text: 'Müşterilerimiz ve ortaklarımız tarafından bize duyulan güveni veya bütünlüğümüzü tehlikeye atabilecek çıkar çatışmalarından kaçınıyoruz. Potansiyel çatışmalar açıklanır ve etik standartlarımızı korumak için uygun şekilde yönetilir.' },
                { title: 'Rüşvet ve Yolsuzlukla Mücadele', text: 'DragLab, rüşvet ve yolsuzluğa karşı sıfır tolerans politikasına sahiptir. Tüm iş işlemlerimizi şeffaf ve etik bir şekilde yürütüyor, herhangi bir yolsuz uygulamaya dahil olmuyor veya onaylamıyoruz.' },
                { title: 'Sosyal Sorumluluk', text: 'İş faaliyetlerimiz aracılığıyla topluma olumlu bir katkıda bulunmaya kararlıyız. Topluluk girişimlerini destekliyor, gönüllülüğü teşvik ediyor ve sorumlu bir kurumsal vatandaş olmaya çalışıyoruz.' },
                { title: 'Sağlık ve Güvenlik', text: 'Çalışanlarımızın, müşterilerimizin ve ortaklarımızın sağlığı ve güvenliği önceliğimizdir. Tüm ilgili güvenlik düzenlemelerine uyarak güvenli ve sağlıklı bir çalışma ortamı sağlamaya kararlıyız.' },
                { title: 'Yenilik ve Sürekli İyileştirme', text: 'Yenilik, DragLab’ın kalbinde yer alır. Etik standartlarımıza bağlı kalarak yaratıcılığı ve deneyselliği teşvik eden sürekli iyileştirme kültürünü destekliyoruz.' },
                { title: 'Müşteri Odaklılık', text: 'Müşterilerimiz misyonumuzun merkezindedir. İhtiyaçlarını anlamaya, yüksek kaliteli ürünler ve hizmetler sunmaya ve etik iş uygulamaları ve açık iletişim yoluyla müşteri memnuniyetini sağlamaya kendimizi adadık.' },
                { title: 'İşbirliği ve Takım Çalışması', text: 'İşbirliği ve takım çalışmasının gücüne inanıyoruz. Birlikte çalışarak hedeflerimize ulaşabilir ve müşterilerimiz ve paydaşlarımız için değer yaratabiliriz.' },
                { title: 'Etik Pazarlama ve Reklam', text: 'Dürüst ve etik pazarlama uygulamalarına bağlıyız. Reklamlarımız doğru, yanıltıcı olmayan ve ürünlerimizin ve hizmetlerimizin kalitesini ve değerini yansıtıyor.' },
                { title: 'Tedarik Zinciri Sorumluluğu', text: 'Tedarikçilerimizin ve ortaklarımızın etik uygulamalara olan bağlılığımızı paylaşmasını bekliyoruz. Tedarik zincirimizin sosyal olarak sorumlu ve çevresel olarak sürdürülebilir bir şekilde işlemesini sağlamak için onlarla yakın çalışıyoruz.' },
                { title: 'Fikri Mülkiyet', text: 'Fikri mülkiyet haklarına saygı duyuyoruz ve başkalarının da aynı saygıyı göstermesini bekliyoruz. Fikirlerimizin etik standartlarımıza uygun şekilde kullanılmasını sağlamak için yeniliklerimizi koruyoruz.' },
                { title: 'Şeffaflık ve Açıklama', text: 'İş operasyonlarımızda şeffaflığa inanıyoruz. Faaliyetlerimiz, performansımız ve etik uygulamalarımız hakkında paydaşlarımıza doğru ve zamanında bilgi sağlamaya kararlıyız.' },
                { title: 'Çalışan Gelişimi', text: 'Çalışanlarımızın büyümesine ve gelişimine yatırım yapıyoruz. Sürekli öğrenme, beceri geliştirme ve kariyer ilerlemesi için fırsatlar sunarak iş gücümüzün yarının zorluklarıyla başa çıkmasını sağlıyoruz.' }
            ]
        },

    };

    const t = translations[lang] || translations['EN'];

    res.render('customer/CodeofEthics', {
        pageTitle: t.pageTitle,
        metaDescription: t.metaDescription,
        ogTitle: t.ogTitle,
        ogDescription: t.ogDescription,
        ogImage: t.ogImage,
        sectionHeading: t.sectionHeading,
        sections: t.sections,
        closingStatement: t.closingStatement,
        closingStatementBold: t.closingStatementBold,
        lang
    });

};


exports.getQualityPolicy = (req, res, next) => {
    const supportedLangs = allanguages;
    const rawLang = req.params.lang?.toUpperCase() || 'EN';
    const lang = supportedLangs.includes(rawLang) ? rawLang : 'EN';

    const policyContent = {
        EN: {
            pageTitle: "Quality Policy",
            metaDescription: "Read NanoDrag’s commitment to quality, compliance, safety, and continuous improvement.",
            status: "Make It Right, Reliable, and Cost-Effective",
            contactInfo: `NanoDrag Technology GmbH<br> Alfred-Herrhausen-Allee 3-5<br> D-65760 Eschborn Germany<br> Tel: +49 6196 400816<br> Email: <a href="mailto:info@drag-lab.de">info@drag-lab.de</a><br>`,
            sections: [
                {
                    title: "Our Commitment",
                    body: `At NANODRAG TECHNOLOGY GmbH, our commitment is to provide our customers with high-quality products that comply with international requirements and consistently meet or exceed expectations for performance, reliability, and safety — all while ensuring competitive cost-effectiveness.`
                },
                {
                    title: "Continuous Improvement and Quality Standards",
                    body: `To achieve this, we have established and continue to improve the effectiveness of our Quality Management System (QMS) in accordance with internationally recognized standards. We ensure that an adequate framework is in place for setting and reviewing quality objectives aligned with our strategic direction.`
                },
                {
                    title: "Compliance and Responsibility",
                    body: `We take great care in every aspect of our work to ensure the final products fully meet client, legal, and regulatory requirements. Our approach is built on awareness of best practices, continuous monitoring of industry innovations, and the adoption of advanced strategies to deliver outstanding products and services.`
                },
                {
                    title: "Empowering Our Team",
                    body: `We are relentlessly working to ensure that customer needs are always prioritized to be met in every project. We proactively invest in staff training and development, empowering our teams with the competencies needed to meet high standards of quality and performance.`
                },
                {
                    title: "Open Communication and Trust",
                    body: `We maintain transparency with our clients, promoting open communication and swift resolution of any challenges that may arise. This fosters trust and enhances collaboration throughout the customer journey.`
                },
                {
                    title: "Culture of Excellence",
                    body: `Excellence and innovation are appreciated and rewarded within our organization to encourage a strong, positive quality culture. By implementing clear internal standards, we collaboratively streamline processes, enhance efficiency, and deliver consistent satisfaction for our customers’ experiences.`
                },
                {
                    title: "Review and Innovation",
                    body: `Finally, we are continuously improving through regular reviews and feedback mechanisms, we enhance our processes, products, and services accordingly. We encourage innovation and embrace new technologies to stay ahead in the industry.`
                }
            ]
        },
        TR: {
            pageTitle: "Kalite Politikası",
            metaDescription: "NanoDrag'ın kalite, uyumluluk, güvenlik ve sürekli iyileştirme taahhüdünü okuyun.",
            status: "Doğru, Güvenilir ve Maliyet Etkin",
            contactInfo: `NanoDrag Technology GmbH<br> Alfred-Herrhausen-Allee 3-5<br> D-65760 Eschborn Almanya<br> Tel: +49 6196 400816<br> E-posta: <a href="mailto:info@drag-lab.de">info@drag-lab.de</a><br>`,
            sections: [
                {
                    title: "Taahhüdümüz",
                    body: `NANODRAG TECHNOLOGY GmbH olarak, müşterilerimize uluslararası gereksinimlere uygun, performans, güvenilirlik ve güvenlik açısından beklentileri sürekli karşılayan veya aşan yüksek kaliteli ürünler sunmayı taahhüt ediyoruz - tüm bunları rekabetçi maliyet etkinliği sağlarken yapıyoruz.`
                },
                {
                    title: "Sürekli İyileştirme ve Kalite Standartları",
                    body: `Bunu başarmak için, uluslararası tanınan standartlara uygun olarak Kalite Yönetim Sistemimizin (KYS) etkinliğini kurduk ve geliştirmeye devam ediyoruz. Stratejik yönümüzle uyumlu kalite hedeflerinin belirlenmesi ve gözden geçirilmesi için uygun bir çerçevenin mevcut olmasını sağlıyoruz.`
                },
                {
                    title: "Uyumluluk ve Sorumluluk",
                    body: `Son ürünlerin müşteri, yasal ve düzenleyici gereksinimleri tam olarak karşıladığından emin olmak için çalışmalarımızın her yönünde büyük özen gösteriyoruz. Yaklaşımımız, en iyi uygulamalara olan farkındalık, sektör yeniliklerinin sürekli izlenmesi ve olağanüstü ürünler ve hizmetler sunmak için gelişmiş stratejilerin benimsenmesi üzerine kuruludur.`
                },
                {
                    title: "Ekibimizi Güçlendirme",
                    body: `Müşteri ihtiyaçlarının her projede her zaman öncelikli olmasını sağlamak için durmaksızın çalışıyoruz. Personel eğitimi ve gelişimine proaktif olarak yatırım yapıyor, ekiplerimizi yüksek kalite ve performans standartlarını karşılamak için gereken yetkinliklerle güçlendiriyoruz.`
                },
                {
                    title: "Açık İletişim ve Güven",
                    body: `Müşterilerimizle şeffaflığı koruyor, açık iletişimi ve ortaya çıkabilecek herhangi bir zorluğun hızlı çözümünü teşvik ediyoruz. Bu, güveni artırır ve müşteri yolculuğu boyunca işbirliğini geliştirir.`
                },
                {
                    title: "Mükemmellik Kültürü",
                    body: `Mükemmellik ve yenilik, güçlü, pozitif bir kalite kültürünü teşvik etmek için organizasyonumuz içinde takdir edilir ve ödüllendirilir. Net iç standartlar uygulayarak, süreçleri birlikte kolaylaştırır, verimliliği artırır ve müşterilerimizin deneyimleri için tutarlı memnuniyet sağlar.`
                },
                {
                    title: "Gözden Geçirme ve Yenilik",
                    body: `Son olarak, düzenli incelemeler ve geri bildirim mekanizmaları aracılığıyla sürekli olarak iyileştiriyoruz, süreçlerimizi, ürünlerimizi ve hizmetlerimizi buna göre geliştiriyoruz. Yeniliği teşvik ediyor ve sektörde önde kalmak için yeni teknolojileri benimsiyoruz.`
                }
            ]
        },


    };

    res.render('customer/QualityPolicy', {
        lang,
        policyContent,
        pageTitle: policyContent[lang].pageTitle,
        metaDescription: policyContent[lang].metaDescription
    });

};




exports.getSustainabilityPolicy = (req, res, next) => {
    const supportedLangs = allanguages;
    const rawLang = req.params.lang?.toUpperCase() || 'EN';
    const lang = supportedLangs.includes(rawLang) ? rawLang : 'EN';

    const sustainabilityPolicyContent = {
        EN: {
            pageTitle: "Sustainability Policy",
            metaDescription: "Read NanoDrag’s commitment to environmental protection and sustainability in accordance with ISO 14001:2015.",
            status: "Make It Sustainable, Safe, and Responsible",
            contactInfo: `NanoDrag Technology GmbH<br> Alfred-Herrhausen-Allee 3-5<br> D-65760 Eschborn Germany<br> Tel: +49 6196 400816<br> Email: <a href="mailto:info@drag-lab.de">info@drag-lab.de</a><br>`,
            sections: [
                {
                    title: "Sustainability Policy",
                    body: `We at NANODRAG TECHNOLOGY GmbH recognize our responsibility to protect the environment as a manufacturer and distributor of laboratory equipment. We acknowledge that our operations and products have environmental impacts, and we are committed to managing these impacts in an environmentally responsible manner while keeping the highest quality met for our products and services. This Environmental Policy aligns with the requirements of ISO 14001:2015 and reflects our dedication to integrating environmental considerations into our business strategy and daily operations.`
                },
                {
                    title: "Commitment to Compliance and Continuous Improvement",
                    body: `We are committed to protecting the environment and to full compliance with all applicable environmental laws, regulations, and other obligations. We strive to prevent pollution and minimize any negative impact by adopting best practices in waste management, efficient use of resources, and emission reduction. We aim to meet or exceed relevant environmental standards and continuously improve our processes to reduce our environmental footprint, thereby preserving natural resources for future generations.`
                },
                {
                    title: "Shared Responsibility",
                    body: `Environmental responsibility is a shared commitment across our organization. All members of our team and parties working on our behalf are expected to adhere to this policy and support it in their daily work. We provide training and resources to raise environmental awareness and empower our team to contribute ideas and actions for improvement.`
                }
            ]
        },
        TR: {
            pageTitle: "Sürdürülebilirlik Politikası",
            metaDescription: "NanoDrag'ın ISO 14001:2015'e uygun olarak çevre koruma ve sürdürülebilirliğe olan bağlılığını okuyun.",
            status: "Çevresel Sürdürülebilirliğe Bağlılık",
            contactInfo: `NanoDrag Technology GmbH<br> Alfred-Herrhausen-Allee 3-5<br> D-65760 Eschborn Almanya<br> Tel: +49 6196 400816<br> E-posta: <a href="mailto:info@drag-lab.de">info@drag-lab.de</a><br>`,
            sections: [
                {
                    title: "Sürdürülebilirlik Politikası",
                    body: `NANODRAG TECHNOLOGY GmbH olarak, laboratuvar ekipmanları üreticisi ve distribütörü olarak çevreyi koruma sorumluluğumuzu kabul ediyoruz. Operasyonlarımızın ve ürünlerimizin çevresel etkileri olduğunu kabul ediyor ve bu etkileri çevresel açıdan sorumlu bir şekilde yönetmeye kararlıyız; aynı zamanda ürünlerimiz ve hizmetlerimiz için en yüksek kaliteyi sağlamaya devam ediyoruz. Bu Çevre Politikası, ISO 14001:2015 gereksinimleriyle uyumludur ve çevresel hususları iş stratejimize ve günlük operasyonlarımıza entegre etme taahhüdümüzü yansıtır.`
                },
                {
                    title: "Uyum ve Sürekli İyileştirme Taahhüdü",
                    body: `Çevreyi korumaya ve tüm geçerli çevre yasalarına, düzenlemelere ve diğer yükümlülüklere tam uyum sağlamaya kararlıyız. Atık yönetimi, kaynakların verimli kullanımı ve emisyon azaltımı konularında en iyi uygulamaları benimseyerek kirliliği önlemeye ve olumsuz etkileri en aza indirmeye çalışıyoruz. İlgili çevre standartlarını karşılamayı veya aşmayı ve çevresel ayak izimizi azaltmak için süreçlerimizi sürekli olarak iyileştirmeyi hedefliyoruz; böylece gelecek nesiller için doğal kaynakları koruyoruz.`
                },
                {
                    title: "Paylaşılan Sorumluluk",
                    body: `Çevresel sorumluluk, organizasyonumuz genelinde paylaşılan bir taahhüttür. Ekibimizin tüm üyeleri ve bizim adımıza çalışan taraflar, bu politikaya uymalı ve günlük çalışmalarında desteklemelidir. Çevresel farkındalığı artırmak ve ekibimizi iyileştirme için fikir ve eylemlerle katkıda bulunmaya teşvik etmek için eğitim ve kaynaklar sağlıyoruz.`
                }
            ]
        },

    };


    res.render('customer/SustainabilityPolicy', {
        lang,
        sustainabilityPolicyContent,
        pageTitle: sustainabilityPolicyContent[lang].pageTitle,
        metaDescription: sustainabilityPolicyContent[lang].metaDescription
    });


};




exports.getQualifications = (req, res, next) => {
    // Use the lang already resolved by middleware when possible
    const supportedLangs = allanguages; // ['EN', 'TR']
    const langFromMiddleware = (res.locals.lang || '').toUpperCase();
    const rawLang = (req.params.lang || req.query.lang || 'EN').toUpperCase();

    const candidateLang = langFromMiddleware || rawLang;
    const lang = supportedLangs.includes(candidateLang) ? candidateLang : 'EN';

    // Your existing translations object, unchanged

    const qualificationsContent = {
        EN: {
            pageTitle: "Qualifications",
            metaDescription: "Learn about DragLab's quality certifications, compliance, technical expertise, after-sales support, and global partnerships.",
            status: "Certified, Compliant, Experienced",
            contactInfo: `NanoDrag Technology GmbH<br> Alfred-Herrhausen-Allee 3-5<br> D-65760 Eschborn Germany<br> Tel: +49 6196 400816<br> Email: <a href="mailto:info@drag-lab.de">info@drag-lab.de</a><br>`,
            sections: [
                {
                    title: "Quality Assurance & Certifications",
                    body: `Quality is central to our operations at Nanodrag Technology GmbH. Our quality management system is certified adhering to the ISO 9001 and ISO 14001 standards, ensuring strong quality and environmental management systems. Each DragLab product undergoes strict quality control checks to meet international standards. In collaboration with third-party audits, we do regular checks to confirm our compliance, while continuous employee training promotes a strong culture of quality across all levels.`
                },
                {
                    title: "Compliance & International Standards",
                    body: `All our products are designed and manufactured in compliance with European directives. We ensure that our equipment meets both European and global regulatory requirements, providing customers with safe, certified, and globally accepted solutions for their laboratories.`
                },
                {
                    title: "Technical Expertise & Experience",
                    body: `With over 20 years of experience in the laboratory equipment industry, DragLab Technologies prides itself on deep technical expertise and innovation. Our team of highly qualified scientists and engineers brings decades of combined experience, ensuring that every solution we provide—from laboratory incubators to drying ovens and centrifuges—is backed by profound knowledge and proven know-how. This rich experience and specialization allow us to understand our customers’ needs and exceed their expectations in reliability and performance.`
                },
                {
                    title: "Warranty & After Sales",
                    body: `At DragLab Technologies, we stand behind the reliability of our products with a clear warranty policy and responsive after-sales support. Our devices, whether it's a centrifuge, drying oven, water distillation, or hotplate magnetic stirrer, are covered by a standard manufacturer’s warranty, ensuring high customer care and long-term performance. In addition, our dedicated service team provides prompt technical assistance, spare parts, and maintenance solutions to minimize downtime and enhance customer satisfaction. We aim to build lasting relationships by offering comprehensive support well beyond the point of sale.`
                },
                {
                    title: "Global Presence & Trusted Partnerships",
                    body: `With a growing global distribution network and long-standing partnerships in Europe, Middle East, Asia, and beyond, DragLab Technologies is recognized as a reliable partner in the laboratory equipment sector. Our international presence allows us to support clients worldwide with consistent quality and service.`
                },
                {
                    title: "Commitment to Training & Support",
                    body: `We offer professional training programs and technical documentation to ensure our partners and customers can take full advantage of all our products’ features. Whether through on-site training, remote support, or user manuals, we equip our clients with the knowledge and confidence to operate and maintain their devices.`
                }
            ]
        },
        TR: {
            pageTitle: "Nitelikler",
            metaDescription: "DragLab'ın kalite sertifikaları, uyumluluk, teknik uzmanlık, satış sonrası destek ve küresel ortaklıkları hakkında bilgi edinin.",
            status: "Sertifikalı, Uyumlu, Deneyimli",
            contactInfo: `NanoDrag Technology GmbH<br> Alfred-Herrhausen-Allee 3-5<br> D-65760 Eschborn Almanya<br> Tel: +49 6196 400816<br> E-posta: <a href="mailto:info@draglab.com">info@draglab.com</a>`,
            sections: [
                {
                    title: "Kalite Güvencesi ve Sertifikalar",
                    body: `Kalite, Nanodrag Technology GmbH'deki operasyonlarımızın merkezindedir. Kalite yönetim sistemimiz, güçlü kalite ve çevre yönetim sistemlerini garanti eden ISO 9001 ve ISO 14001 standartlarına uygun olarak sertifikalandırılmıştır. Her DragLab ürünü, uluslararası standartlara uygunluğu sağlamak için sıkı kalite kontrol kontrollerinden geçer. Üçüncü taraf denetimleri ile işbirliği içinde, uyumluluğumuzu doğrulamak için düzenli kontroller yapıyoruz ve sürekli çalışan eğitimi, tüm seviyelerde güçlü bir kalite kültürünü teşvik ediyor.`
                },
                {
                    title: "Uyumluluk ve Uluslararası Standartlar",
                    body: `Tüm ürünlerimiz, Avrupa direktiflerine uygun olarak tasarlanmış ve üretilmiştir. Ekipmanlarımızın hem Avrupa hem de küresel düzenleyici gereksinimleri karşıladığından emin oluyoruz ve müşterilere laboratuvarları için güvenli, sertifikalı ve dünya çapında kabul gören çözümler sunuyoruz.`
                },
                {
                    title: "Teknik Uzmanlık ve Deneyim",
                    body: `Laboratuvar ekipmanları endüstrisinde 20 yılı aşkın deneyime sahip olan DragLab Technologies, derin teknik uzmanlık ve yenilikle gurur duymaktadır. Yüksek nitelikli bilim insanları ve mühendislerden oluşan ekibimiz, her sağladığımız çözümün - laboratuvar inkübatörlerinden kurutma fırınlarına ve santrifüjlere kadar - derin bilgi ve kanıtlanmış bilgi birikimiyle desteklendiğinden emin olmak için onlarca yıllık birleşik deneyim getiriyor. Bu zengin deneyim ve uzmanlık, müşterilerimizin ihtiyaçlarını anlamamızı ve güvenilirlik ve performansta beklentilerini aşmamızı sağlıyor.`
                },
                {
                    title: "Garanti ve Satış Sonrası Hizmet",
                    body: `DragLab Technologies'te, net bir garanti politikası ve duyarlı satış sonrası destekle ürünlerimizin güvenilirliğinin arkasındayız. Santrifüj, kurutma fırını, su distilasyonu veya manyetik karıştırıcı gibi cihazlarımız, yüksek müşteri bakımı ve uzun vadeli performans sağlayan standart bir üretici garantisi ile korunmaktadır. Ayrıca, özel servis ekibimiz, kesinti süresini en aza indirmek ve müşteri memnuniyetini artırmak için hızlı teknik destek, yedek parça ve bakım çözümleri sunar. Satış noktasının ötesinde kapsamlı destek sunarak kalıcı ilişkiler kurmayı hedefliyoruz.`
                },
                {
                    title: "Küresel Varlık ve Güvenilir Ortaklıklar",
                    body: `Gelişen küresel dağıtım ağımız ve Avrupa, Orta Doğu, Asya ve ötesinde uzun süredir devam eden ortaklıklarımızla DragLab Technologies, laboratuvar ekipmanları sektöründe güvenilir bir ortak olarak tanınmaktadır. Uluslararası varlığımız, dünya çapındaki müşterilere tutarlı kalite ve hizmetle destek olmamızı sağlıyor.`
                },
                {
                    title: "Eğitim ve Destek Taahhüdü",
                    body: `Tüm ürünlerimizin özelliklerinden tam olarak yararlanabilmeleri için ortaklarımıza ve müşterilerimize profesyonel eğitim programları ve teknik dokümantasyon sunuyoruz. İster yerinde eğitim, uzaktan destek veya kullanıcı kılavuzları aracılığıyla olsun, müşterilerimizi cihazlarını çalıştırmak ve bakımını yapmak için gerekli bilgi ve güvenle donatıyoruz.`
                }
            ]
        },

    };

    const content = qualificationsContent[lang] || qualificationsContent.EN;

    const t0 = Date.now();

    res.render('customer/Qualifications', {
        lang,
        pageTitle: content.pageTitle,
        metaDescription: content.metaDescription,
        status: content.status,
        contactInfo: content.contactInfo,
        sections: content.sections,
        qualificationsContent
        // ❌ no products here – navbar uses navProducts from middleware
    });

    const elapsed = Date.now() - t0;
    console.log(`🧩 getQualifications controller took ${elapsed} ms`);
};



exports.getLicensePage = (req, res, next) => {
    // Prefer the lang already resolved by middleware
    const langFromMiddleware = res.locals.lang;
    const langFromRoute = (req.params.lang || req.query.lang || 'EN').toUpperCase();
    const lang = (langFromMiddleware || langFromRoute).toUpperCase();

    const meta = {
        EN: {
            pageTitle: 'Licenses & Attributions',
            description: 'View the licenses and attributions for images, icons, and third-party assets used on DragLab\'s website.',
        },
        TR: {
            pageTitle: 'Lisanslar ve Atıflar',
            description: 'DragLab web sitesinde kullanılan resimler, simgeler ve üçüncü taraf varlıklar için lisansları ve atıfları görüntüleyin.',
        },
    };

    const selectedMeta = meta[lang] || meta.EN;

    const t0 = Date.now();

    res.render('customer/license', {
        lang,
        pageTitle: selectedMeta.pageTitle,
        metaDescription: selectedMeta.description
        // no products here
    });

    const elapsed = Date.now() - t0;
    console.log(`🧩 getLicensePage controller took ${elapsed} ms`);
};




exports.getaboutus = (req, res, next) => {

    const langFromMiddleware = res.locals.lang;
    const langFromParams = req.params.lang?.toUpperCase() || 'TR';
    const lang = langFromMiddleware || langFromParams;

    const translations = {
        EN: {
            pageTitle: 'About Us - TopElit',
            metaDescription: 'Learn about TopElit’s vision, mission, and values. Explore our innovative lab equipment and commitment to quality and sustainability.',
            ogTitle: 'About Us | TopElit',
            ogDescription: 'Discover how TopElit leads the lab equipment market with innovation, integrity, and customer focus.',
            ogImage: 'https://yourdomain.com/assets/Imgs/SEO/about-us.jpg',
            sectionHeading: 'About Us',
            featuresTitle: 'Feature Points',
            tabs: {
                vision: {
                    title: 'Vision',
                    sectionHeading: 'Global Leadership',
                    subtitle: `Innovation, quality, and customer-driven success.`,
                    desc: 'To be the global partner of choice for laboratories by delivering innovative, high-quality, and cost-effective equipment where advanced technology meets modern design, with customer-focused approach across a diverse range of laboratory devices and medical equipment, driving scientific progress worldwide.'
                },
                mission: {
                    title: 'Mission',
                    sectionHeading: 'Innovative Excellence',
                    subtitle: 'Innovation, quality, and customer-driven success.',
                    desc: 'We aim to empower professionals in science and healthcare with advanced, reliable, and user-friendly equipment, driving progress and improving outcomes.'
                },
                values: {
                    title: 'Value',
                    sectionHeading: 'Integrity and Responsibility',
                    subtitle: 'Empowering change through ethical commitment.',
                    desc: 'Integrity is upheld, innovation is driven, responsive support is provided, sustainability is prioritized, customer needs are carefully addressed, excellence is ensured, and an inclusive, collaborative culture is enriched all along with keeping the highest standards met.'
                }
            },
            features: [

                {
                    title: 'Ethics and Integrity',
                    text: 'We are committed to upholding the highest ethical standards in all aspects of our business, with transparent communication, to strengthen trust and practice integrity with employees, customers, suppliers, competitors, and investors.',
                    icon: 'Ethics-and-Integrity.svg',
                    alt: 'Ethics and Integrity icon'
                },
                {
                    title: 'Innovation and Relentless Development ',
                    text: 'Innovation is about creating the highest value by transforming advancements in technology into our products and services to satisfy our customers. Our professional expertise drives innovation to serve our customer focused approach. We offer better solutions for an enhanced experience through our products and services.',
                    icon: 'Innovation-and-Relentless-Development.svg',
                    alt: 'Innovation and Relentless Development icon'
                },
                {
                    title: 'Fast and Perfect Response',
                    text: 'TopElit is committed to responding quickly and reliably to the needs of our customers and partners through our multiple communication channels. Our commitment to providing tailored solutions through our team of professionals ensures minimal downtime, and convenient solutions for your needs.',
                    icon: 'response.png',
                    alt: 'Fast and Perfect Response icon'
                },
                {
                    title: 'Responsibility and Sustainability',
                    text: 'TopElit integrates sustainability into its operations by responsibly managing resources, adhering to ISO 14001 and EU standards, and contributing to a better, high-quality future for generations to come.',
                    icon: 'SustainableEnvironment.png',
                    alt: 'Responsibility and Sustainability icon'
                },
                {
                    title: 'Customer Focus and Service',
                    text: 'We place customers at the heart of our business by adopting a customer-focused approach, listening carefully to their needs, and providing innovative solutions with exceptional service. Through trust-based, lasting partnerships.',
                    icon: 'Customer-Focus-and-Service.svg',
                    alt: 'Customer Focus and Service icon'
                },
                {
                    title: 'Quality and Excellence',
                    text: 'We stick to the highest standards of quality and excellence in all aspects of our business. Each of our products and services are rigorously tested and refined to satisfy and exceed customer expectations.',
                    icon: 'Quality.png',
                    alt: 'Eco-friendly technology icon'
                },
                {
                    title: 'Teamwork and Inclusive Culture',
                    text: 'We highly value teamwork throughout our culture where every voice is heard. By collaborating across all levels and embracing diversity, we empower our people to contribute their best, driving innovation and collective success.',
                    icon: 'Teamwork-and-Inclusive-Culture.svg',
                    alt: 'Teamwork and Inclusive Culture icon'
                }
            ]
        },

        TR: {
            pageTitle: 'Hakkımızda - TopElit',
            metaDescription: 'TopElit’ın vizyonu, misyonu ve değerleri hakkında bilgi edinin. Yenilikçi laboratuvar ekipmanlarımızı ve kalite ve sürdürülebilirliğe olan bağlılığımızı keşfedin.',
            ogTitle: 'Hakkımızda | TopElit',
            ogDescription: 'TopElit’ın yenilik, bütünlük ve müşteri odaklılık ile laboratuvar ekipmanları pazarına nasıl liderlik ettiğini keşfedin.',
            ogImage: 'https://yourdomain.com/assets/Imgs/SEO/about-us.jpg',
            sectionHeading: 'Hakkımızda',
            featuresTitle: 'Özellik Noktaları',
            tabs: {
                vision: {
                    title: 'Vizyon',
                    sectionHeading: 'Küresel Liderlik',
                    subtitle: 'Üstün tasarımla teknolojiyi ilerletmek.',
                    desc: 'Gelişmiş teknolojinin modern tasarımla buluştuğu yenilikçi, yüksek kaliteli ve maliyet etkin ekipmanlar sunarak laboratuvarların tercih ettiği küresel ortak olmaktır. Müşteri odaklı yaklaşımımızla çeşitli laboratuvar cihazları ve tıbbi ekipman yelpazesiyle dünya çapında bilimsel ilerlemeyi destekliyoruz.'
                },
                mission: {
                    title: 'Misyon',
                    sectionHeading: 'Yenilikçi Mükemmellik',
                    subtitle: 'Üstün tasarımla teknolojiyi ilerletmek.',
                    desc: 'Avrupa, Orta Doğu ve Asya’da kimya ve gıda ve içecekten ilaç, biyoteknoloji ve çevreye kadar çeşitli endüstrilerdeki profesyonelleri, yenilikçi, modern tasarımlı ve gelişmiş teknolojiye sahip yüksek kaliteli, Avrupa yapımı laboratuvar ekipmanları sağlayarak güçlendirmek – rekabetçi fiyatlandırma ve müşteri hizmetlerine güçlü bir bağlılıkla desteklenmektedir.'
                },
                values: {
                    title: 'Değerler',
                    sectionHeading: 'Dürüstlük ve Sorumluluk',
                    subtitle: 'Etik taahhütle değişimi güçlendirmek.',
                    desc: 'Dürüstlük korunur, yenilik teşvik edilir, duyarlı destek sağlanır, sürdürülebilirlik önceliklendirilir, müşteri ihtiyaçları dikkatle ele alınır, mükemmellik sağlanır ve en yüksek standartlara uyularak kapsayıcı, işbirlikçi bir kültür zenginleştirilir.'
                }
            },
            features: [
                {
                    title: 'Etik ve Dürüstlük',
                    text: 'İşimizin her alanında en yüksek etik standartları korumaya, şeffaf iletişimle güveni güçlendirmeye ve çalışanlar, müşteriler, tedarikçiler, rakipler ve yatırımcılarla dürüstlük uygulamaya kararlıyız.',
                    icon: 'innovation.png',
                    alt: 'Laboratuvar inovasyon simgesi'
                },
                {
                    title: 'Yenilik ve Sürekli Gelişim',
                    text: 'Yenilik, teknolojideki ilerlemeleri ürünlerimize ve hizmetlerimize dönüştürerek müşterilerimizin ihtiyaçlarını karşılamak için en yüksek değeri yaratmaktır. Profesyonel uzmanlığımız, müşteri odaklı yaklaşımımızı desteklemek için yeniliği yönlendirir. Ürünlerimiz ve hizmetlerimiz aracılığıyla geliştirilmiş bir deneyim için daha iyi çözümler sunuyoruz.',
                    icon: 'Quality.png',
                    alt: 'Kalite güvencesi simgesi'
                },
                {
                    title: 'Hızlı ve Mükemmel Yanıt',
                    text: 'TopElit, çoklu iletişim kanallarımız aracılığıyla müşterilerimizin ve ortaklarımızın ihtiyaçlarına hızlı ve güvenilir bir şekilde yanıt vermeye kararlıdır. Profesyonel ekibimiz aracılığıyla özelleştirilmiş çözümler sunma taahhüdümüz, minimum kesinti süresi ve ihtiyaçlarınız için uygun çözümler sağlar.',
                    icon: 'Certification.png',
                    alt: 'Sertifikasyon uyumluluğu simgesi'
                },
                {
                    title: 'Sorumluluk ve Sürdürülebilirlik',
                    text: 'TopElit, kaynakları sorumlu bir şekilde yöneterek, ISO 14001 ve AB standartlarına uyarak ve gelecek nesiller için daha iyi, yüksek kaliteli bir geleceğe katkıda bulunarak sürdürülebilirliği operasyonlarına entegre eder.',
                    icon: 'response.png',
                    alt: 'Hızlı müşteri yanıt simgesi'
                },
                {
                    title: 'Müşteri Odaklılık ve Hizmet',
                    text: 'Müşterileri işimizin merkezine koyuyoruz, müşteri odaklı bir yaklaşım benimseyerek, ihtiyaçlarını dikkatle dinleyerek ve olağanüstü hizmetle yenilikçi çözümler sunarak. Güvene dayalı, kalıcı ortaklıklar aracılığıyla.',
                    icon: 'WarrantyAfterSales.png',
                    alt: 'Garanti ve hizmet simgesi'
                },
                {
                    title: 'Kalite ve Mükemmellik',
                    text: 'İşimizin her alanında en yüksek kalite ve mükemmellik standartlarına bağlıyız. Ürünlerimizin ve hizmetlerimizin her biri, müşteri beklentilerini karşılamak ve aşmak için titizlikle test edilir ve iyileştirilir.',
                    icon: 'SustainableEnvironment.png',
                    alt: 'Çevre dostu teknoloji simgesi'
                },
                {
                    title: 'Takım Çalışması ve Kapsayıcı Kültür',
                    text: 'Her sesin duyulduğu kültürümüzde takım çalışmasına büyük değer veriyoruz. Tüm seviyelerde işbirliği yaparak ve çeşitliliği kucaklayarak, insanlarımızın en iyisini katkıda bulunmalarını sağlıyor, yeniliği ve kolektif başarıyı teşvik ediyoruz.',
                    icon: 'Safety.png',
                    alt: 'Güvenlik standartları simgesi'
                }
            ]


        },

    };

    const t = translations[lang] || translations.TR;

    const t0 = Date.now();

    res.render('customer/about-us', {
        pageTitle: t.pageTitle,
        metaDescription: t.metaDescription,
        ogTitle: t.ogTitle,
        ogDescription: t.ogDescription,
        ogImage: t.ogImage,
        sectionHeading: t.sectionHeading,
        featuresTitle: t.featuresTitle,
        lang,
        tabs: t.tabs,
        features: t.features
    });

    const elapsed = Date.now() - t0;
    console.log(`🧩 getaboutus controller took ${elapsed} ms`);
};
