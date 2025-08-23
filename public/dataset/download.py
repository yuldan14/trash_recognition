from icrawler.builtin import BingImageCrawler

crawler = BingImageCrawler(storage={"root_dir": "dataset/tumpukan_sampah"})
crawler.crawl(keyword="jalan", max_num=100)
