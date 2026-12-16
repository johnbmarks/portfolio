---
sidebar_position: 1
title: GSI Elasticsearch k-NN plugin (excerpt)
description: Excerpt from an application brief about vector similarity search in Elasticsearch, for GSI Technology.
---

# GSI Elasticsearch k-NN plugin: application brief (excerpt)

## About this sample

I worked on this application brief with colleagues at GSI Technology. The brief describes how the GSI Elasticsearch k-NN plugin extends Elasticsearch to support vector similarity search, including multimodal search use cases.

This is a slightly edited and condensed version. It focuses on the plugin's capabilities and architecture; performance benchmarks from the original document are omitted.

For related information and performance data, see the GSI Technology article [Elasticsearch nearest neighbor search options](https://gsitechnology.com/elasticsearch-nearest-neighbor-search-options/). Original brief © 2021 GSI Technology, Inc.

---

## Introduction

The GSI Elasticsearch k-NN plugin supports nearest neighbor vector similarity searches using Elasticsearch's `dense_vector` type. The plugin provides a high-performance, low-latency, low-power solution for billion-scale vector similarity searches, combining traditional Elasticsearch text filters with vector queries.

Elasticsearch was originally designed as a text and document search engine. The GSI Elasticsearch k-NN plugin extends its capabilities beyond traditional text search. The plugin opens the door to other data types like images, video, and audio—any data type that can be represented as a compact, semantically rich numeric vector. Vectors enable searches for items most similar to a given query (nearest neighbors) and support applications such as visual search, face recognition, natural language processing (NLP), and recommendation systems.

## Scales to billions of documents

Core Elasticsearch relies on a computationally expensive, exhaustive `match_all` search, making it too slow for the initial large-scale retrieval step in a vector similarity search pipeline. This limits core Elasticsearch to scoring documents on a small, filtered set of vectors.

Instead of using an exhaustive `match_all` search, the GSI plugin performs an approximate nearest neighbor vector similarity search. This enables the plugin to scale to billions of documents and handle the initial retrieval step in a search pipeline.

## Supports multimodal search

Multimodal search, which combines different data types such as images and text, is an emerging approach to information retrieval. Retail sectors such as fashion and home design are particularly well suited to multimodal search. Visual search is valuable in these areas because style can be difficult to describe using text alone.

Text search is also essential because product information, such as item descriptions, titles, categories, and brands, is generally used to filter visual search results. A solution that combines vector similarity search with text filtering is therefore needed to support multimodal search.

Open-source search libraries do not handle multimodal search well. The popular open-source vector search libraries, such as FAISS and NMSLIB, are good at nearest neighbor vector search, but lack support for efficient filtering of data. For example, it would be difficult for FAISS to apply textual filters to the results of a nearest neighbor vector search.

The GSI Elasticsearch plugin supports multimodal searches. For example, as shown in Figure 1, a user can first perform a vector similarity search to find images similar to a query image, then filter the results by color.

```json
{
  "query": {
    "bool": {
      "must": [
        {
          "gsi_similarity": {
            "field": "data",
            "vector": [1.21439, 3.10212, -1.16291],
            "topk": 20
          }
        }
      ],
      "filter": [
        {
          "term": {
            "color": "red"
          }
        }
      ]
    }
  }
}
```

**Figure 1: Multimodal query example.** A user first retrieves the 20 nearest neighbors (`topk: 20`) to the query vector, then applies a text filter to identify items whose color is `red`.

## No need to reindex documents

Other plugins require custom field types and codecs to support vector search. Consequently, existing indices that use Elasticsearch's `dense_vector` field type must be remapped and reindexed before they can be used with those plugins. This reindexing is costly because most other vector plugins use graph-based search approaches that involve slow, memory-intensive indexing.

As seen in Figure 2 below, the GSI Elasticsearch k-NN plugin uses the core Elasticsearch `dense_vector` field type and index mapping, so there is no need to reindex.

```json
{
  "mappings": {
    "properties": {
      "my_vector1": {
        "type": "dense_vector",
        "dims": 2
      }
    }
  }
}
```

**Figure 2: GSI Elasticsearch k-NN plugin example.** The GSI Elasticsearch plugin requires no reindexing because the mapping for the `dense_vector` field type is the same as core Elasticsearch's.

## Provides a simple, production-ready vector search architecture

Popular open-source vector search libraries, such as FAISS and NMSLIB, provide good results for nearest neighbor benchmarks, but they are not easily integrated into a production search system. For example, building a scalable distributed system and managing its indexing infrastructure would still be the responsibility of the developer.

With Elasticsearch, that is already taken care of because two of its key strengths are horizontal scaling and index management. The GSI Elasticsearch k-NN plugin builds on those strengths and extends the power of Elasticsearch even further by integrating nearest neighbor vector similarity search directly into Elasticsearch. By using the existing Elasticsearch query interface, the plugin provides a straightforward, production-ready solution for vector similarity search.
